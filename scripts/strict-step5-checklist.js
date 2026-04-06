/* eslint-disable no-console */
const axios = require("axios");
const FormData = require("form-data");

const API_BASE = process.env.API_BASE_URL || "http://localhost:4000/api";
const HOSPITAL_ID = "HSP-DEMO-001";

const DEMO = {
  admin: { email: "admin@demo.hrcs.com", password: "Password123!" },
  doctor: { email: "doctor@demo.hrcs.com", password: "Password123!" },
  nurse: { email: "nurse@demo.hrcs.com", password: "Password123!" }
};

const results = [];

const nowIso = () => new Date().toISOString();

const formatError = (error) => {
  const status = error?.response?.status;
  const message =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Unknown error";
  return status ? `HTTP ${status}: ${message}` : message;
};

const addResult = (id, title, pass, detail = "") => {
  results.push({ id, title, pass, detail });
  const flag = pass ? "PASS" : "FAIL";
  const suffix = detail ? ` -> ${detail}` : "";
  console.log(`[${flag}] ${id} ${title}${suffix}`);
};

const addSkipped = (id, title, reason) => {
  results.push({ id, title, pass: null, detail: reason });
  console.log(`[SKIP] ${id} ${title} -> ${reason}`);
};

const client = (token) =>
  axios.create({
    baseURL: API_BASE,
    headers: token
      ? {
          Authorization: `Bearer ${token}`
        }
      : undefined
  });

const login = async (email, password) => {
  const response = await client().post("/auth/login", { email, password });
  return response.data.data;
};

const findById = (arr, id, key) => arr.find((item) => item[key] === id);

const hasCompletedConsultation = (arr, consultationId) =>
  arr.some(
    (item) =>
      item.consultationId === consultationId && String(item.status) === "completed"
  );

const hasPrescriptionForConsultation = (arr, consultationId) =>
  arr.some((item) => item.consultationId === consultationId);

const hasNotificationForConsultation = (arr, consultationId) =>
  arr.some(
    (item) =>
      item.relatedEntityType === "consultation" &&
      item.relatedEntityId === consultationId
  );

const run = async () => {
  const runId = Date.now();
  const uniqueSuffix = String(runId).slice(-6);
  const patientName = `Strict Step5 ${uniqueSuffix}`;

  const state = {
    admin: null,
    doctor: null,
    nurse: null,
    doctorProfile: null,
    nurseProfile: null,
    patient: null,
    queueEntry: null,
    consultation: null,
    visit: null,
    prescription: null,
    uploadedFile: null
  };

  try {
    // A. Patient registration
    try {
      state.admin = await login(DEMO.admin.email, DEMO.admin.password);
      addResult("A.1", "Admin login", true);
    } catch (error) {
      addResult("A.1", "Admin login", false, formatError(error));
      throw error;
    }

    try {
      state.doctor = await login(DEMO.doctor.email, DEMO.doctor.password);
      addResult("A.2", "Doctor login", true);
    } catch (error) {
      addResult("A.2", "Doctor login", false, formatError(error));
      throw error;
    }

    try {
      state.nurse = await login(DEMO.nurse.email, DEMO.nurse.password);
      addResult("A.3", "Nurse login", true);
    } catch (error) {
      addResult("A.3", "Nurse login", false, formatError(error));
      throw error;
    }

    const adminApi = client(state.admin.token);
    const doctorApi = client(state.doctor.token);
    const nurseApi = client(state.nurse.token);

    try {
      const usersRes = await adminApi.get("/users", {
        params: { hospitalId: HOSPITAL_ID }
      });
      const users = usersRes.data.data || [];
      state.doctorProfile = users.find((item) => item.email === DEMO.doctor.email);
      state.nurseProfile = users.find((item) => item.email === DEMO.nurse.email);

      if (!state.doctorProfile || !state.nurseProfile) {
        addResult(
          "A.4",
          "Resolve doctor/nurse profiles from user-service",
          false,
          "Could not find seeded doctor/nurse profile"
        );
        throw new Error("Missing doctor/nurse profile");
      }

      addResult("A.4", "Resolve doctor/nurse profiles from user-service", true);
    } catch (error) {
      addResult("A.4", "Resolve doctor/nurse profiles from user-service", false, formatError(error));
      throw error;
    }

    try {
      const createPatientRes = await nurseApi.post("/patients", {
        hospitalId: HOSPITAL_ID,
        fullName: patientName,
        gender: "other",
        age: 36,
        phoneNumber: `0809${uniqueSuffix}`,
        address: "Strict Step5 Address",
        emergencyContactName: "Strict Emergency Contact",
        emergencyContactPhone: "08090000000",
        createdBy: state.nurse.user.userId
      });
      state.patient = createPatientRes.data.data;
      addResult("A.5", "Create patient as nurse", true, state.patient.patientId);
    } catch (error) {
      addResult("A.5", "Create patient as nurse", false, formatError(error));
      throw error;
    }

    try {
      const patientsRes = await nurseApi.get("/patients", {
        params: { hospitalId: HOSPITAL_ID }
      });
      const found = findById(patientsRes.data.data || [], state.patient.patientId, "patientId");
      if (!found) {
        throw new Error("Patient not found in nurse patient listing");
      }
      addResult("A.6", "Patient appears in listing (recent activity source)", true);
    } catch (error) {
      addResult("A.6", "Patient appears in listing (recent activity source)", false, formatError(error));
    }

    try {
      await nurseApi.get(`/patients/${state.patient.patientId}`);
      await nurseApi.get(`/visits/patient/${state.patient.patientId}`);
      await nurseApi.get(`/prescriptions/patient/${state.patient.patientId}`);
      await nurseApi.get(`/files/patient/${state.patient.patientId}`);
      addResult("A.7", "Patient folder data endpoints open successfully", true);
    } catch (error) {
      addResult("A.7", "Patient folder data endpoints open successfully", false, formatError(error));
    }

    // B. Queue flow
    try {
      const queueCreateRes = await nurseApi.post("/queue", {
        hospitalId: HOSPITAL_ID,
        patientId: state.patient.patientId,
        assignedBy: state.nurse.user.userId,
        priority: "normal",
        reasonForVisit: "Strict Step5 queue flow validation"
      });
      state.queueEntry = queueCreateRes.data.data;
      addResult("B.1", "Nurse adds patient to queue", true, String(state.queueEntry._id));
    } catch (error) {
      addResult("B.1", "Nurse adds patient to queue", false, formatError(error));
      throw error;
    }

    try {
      const nurseQueueRes = await nurseApi.get("/queue", {
        params: { hospitalId: HOSPITAL_ID }
      });
      const nurseFound = findById(nurseQueueRes.data.data || [], state.queueEntry._id, "_id");

      const adminQueueRes = await adminApi.get("/queue", {
        params: { hospitalId: HOSPITAL_ID }
      });
      const adminFound = findById(adminQueueRes.data.data || [], state.queueEntry._id, "_id");

      if (!nurseFound || !adminFound) {
        throw new Error("Queue entry missing in nurse or admin queue board");
      }

      addResult("B.2", "Queue entry appears in nurse and admin queue views", true);
    } catch (error) {
      addResult("B.2", "Queue entry appears in nurse and admin queue views", false, formatError(error));
    }

    try {
      await nurseApi.post("/queue", {
        hospitalId: HOSPITAL_ID,
        patientId: state.patient.patientId,
        assignedBy: state.nurse.user.userId,
        priority: "normal",
        reasonForVisit: "Duplicate should be blocked"
      });
      addResult("B.3", "Duplicate active queue entry is blocked", false, "Expected HTTP 409");
    } catch (error) {
      if (error?.response?.status === 409) {
        addResult("B.3", "Duplicate active queue entry is blocked", true);
      } else {
        addResult("B.3", "Duplicate active queue entry is blocked", false, formatError(error));
      }
    }

    // C. Doctor assignment
    try {
      const assignRes = await nurseApi.patch(
        `/queue/${state.queueEntry._id}/assign-doctor`,
        {
          doctorId: state.doctorProfile.userId
        }
      );
      state.queueEntry = assignRes.data.data;
      addResult("C.1", "Nurse assigns doctor", true, state.queueEntry.doctorId);
    } catch (error) {
      addResult("C.1", "Nurse assigns doctor", false, formatError(error));
      throw error;
    }

    try {
      const doctorQueueRes = await doctorApi.get("/queue");
      const doctorFound = findById(doctorQueueRes.data.data || [], state.queueEntry._id, "_id");
      if (!doctorFound) {
        throw new Error("Assigned entry not visible in doctor queue");
      }
      addResult("C.2", "Doctor queue updates with assigned entry", true);
    } catch (error) {
      addResult("C.2", "Doctor queue updates with assigned entry", false, formatError(error));
    }

    try {
      const adminQueueRes = await adminApi.get("/queue", {
        params: { hospitalId: HOSPITAL_ID }
      });
      const row = findById(adminQueueRes.data.data || [], state.queueEntry._id, "_id");
      if (!row || row.doctorId !== state.doctorProfile.userId) {
        throw new Error("Admin queue does not reflect assigned doctor");
      }
      addResult("C.3", "Admin queue reflects assigned doctor", true);
    } catch (error) {
      addResult("C.3", "Admin queue reflects assigned doctor", false, formatError(error));
    }

    // D. Consultation creation/start
    try {
      const consultationCreateRes = await doctorApi.post("/consultations", {
        hospitalId: HOSPITAL_ID,
        patientId: state.patient.patientId,
        doctorId: state.doctor.user.userId,
        queueId: state.queueEntry._id,
        consultationType: "remote"
      });
      state.consultation = consultationCreateRes.data.data;
      addResult("D.1", "Doctor starts from queue by creating consultation", true, state.consultation.consultationId);
    } catch (error) {
      addResult("D.1", "Doctor starts from queue by creating consultation", false, formatError(error));
      throw error;
    }

    try {
      const startRes = await doctorApi.patch(
        `/consultations/${state.consultation.consultationId}/start`,
        {
          videoProvider: "agora"
        }
      );
      state.consultation = startRes.data.data;
      if (state.consultation.status !== "in_progress") {
        throw new Error(`Expected in_progress, got ${state.consultation.status}`);
      }
      addResult("D.2", "Doctor starts consultation session", true, state.consultation.status);
    } catch (error) {
      addResult("D.2", "Doctor starts consultation session", false, formatError(error));
      throw error;
    }

    try {
      const nurseConsultationsRes = await nurseApi.get("/consultations", {
        params: { hospitalId: HOSPITAL_ID }
      });
      const nurseConsultation = findById(
        nurseConsultationsRes.data.data || [],
        state.consultation.consultationId,
        "consultationId"
      );
      if (!nurseConsultation || nurseConsultation.status !== "in_progress") {
        throw new Error("Nurse view does not see in_progress consultation");
      }
      addResult("D.3", "Nurse view sees consultation room as active", true);
    } catch (error) {
      addResult("D.3", "Nurse view sees consultation room as active", false, formatError(error));
    }

    // Create visit record for in-session actions and completion validation
    try {
      const visitCreateRes = await nurseApi.post("/visits", {
        hospitalId: HOSPITAL_ID,
        patientId: state.patient.patientId,
        consultationId: state.consultation.consultationId,
        doctorId: state.doctorProfile.userId,
        nurseId: state.nurseProfile.userId,
        symptoms: ["strict-step5 symptom"],
        status: "pending"
      });
      state.visit = visitCreateRes.data.data;
      addResult("D.4", "Visit record created for consultation", true);
    } catch (error) {
      addResult("D.4", "Visit record created for consultation", false, formatError(error));
    }

    // E. Video room API-level checks
    try {
      await doctorApi.get(
        `/consultations/${state.consultation.consultationId}/video-token`
      );
      await nurseApi.get(
        `/consultations/${state.consultation.consultationId}/video-token`
      );
      addResult("E.1", "Doctor and nurse can fetch video tokens", true);
    } catch (error) {
      addResult("E.1", "Doctor and nurse can fetch video tokens", false, formatError(error));
    }
    addSkipped(
      "E.2",
      "Remote media stream/mute/camera behavior",
      "Manual browser/WebRTC validation required"
    );

    // F. In-session actions
    try {
      const confirmVitalsRes = await nurseApi.patch(
        `/visits/consultation/${state.consultation.consultationId}/confirm-vitals`,
        {}
      );
      state.visit = confirmVitalsRes.data.data;

      await nurseApi.patch(
        `/visits/consultation/${state.consultation.consultationId}/nurse-note`,
        {
          note: `Strict Step5 nurse assist note at ${nowIso()}`
        }
      );

      await nurseApi.patch(
        `/visits/consultation/${state.consultation.consultationId}`,
        {
          status: "in_progress",
          notes: "Patient ready for doctor review"
        }
      );

      addResult("F.1", "Nurse confirms vitals, adds assist note, marks patient ready", true);
    } catch (error) {
      addResult(
        "F.1",
        "Nurse confirms vitals, adds assist note, marks patient ready",
        false,
        formatError(error)
      );
    }

    try {
      await nurseApi.post("/notifications", {
        hospitalId: HOSPITAL_ID,
        recipientUserId: state.doctorProfile.userId,
        type: "general",
        title: "Nurse requests doctor attention",
        message: "Please review patient in active room.",
        relatedEntityType: "consultation",
        relatedEntityId: state.consultation.consultationId
      });
      addResult("F.2", "Nurse can request doctor attention via notification", true);
    } catch (error) {
      addResult("F.2", "Nurse can request doctor attention via notification", false, formatError(error));
    }

    try {
      const form = new FormData();
      form.append("hospitalId", HOSPITAL_ID);
      form.append("patientId", state.patient.patientId);
      form.append("consultationId", state.consultation.consultationId);
      form.append("fileCategory", "document");
      form.append("file", Buffer.from("Strict Step5 file upload"), {
        filename: "strict-step5.txt",
        contentType: "text/plain"
      });

      const fileRes = await axios.post(`${API_BASE}/files/upload`, form, {
        headers: {
          Authorization: `Bearer ${state.nurse.token}`,
          ...form.getHeaders()
        }
      });

      state.uploadedFile = fileRes.data.data;
      addResult("F.3", "Nurse uploads consultation file", true, String(state.uploadedFile._id));
    } catch (error) {
      addResult("F.3", "Nurse uploads consultation file", false, formatError(error));
    }

    try {
      await doctorApi.post("/consultations/notes", {
        consultationId: state.consultation.consultationId,
        patientId: state.patient.patientId,
        doctorId: state.doctorProfile.userId,
        noteType: "note",
        content: `Strict Step5 doctor note at ${nowIso()}`
      });

      await doctorApi.patch(
        `/consultations/${state.consultation.consultationId}/summary`,
        {
          summary: "Strict Step5 consultation summary updated"
        }
      );

      const prescriptionRes = await doctorApi.post("/prescriptions", {
        hospitalId: HOSPITAL_ID,
        patientId: state.patient.patientId,
        consultationId: state.consultation.consultationId,
        doctorId: state.doctorProfile.userId,
        notes: "Strict Step5 prescription notes",
        medications: [
          {
            drugName: "Paracetamol",
            dosage: "500mg",
            frequency: "Twice daily",
            duration: "3 days",
            instructions: "After meals"
          }
        ]
      });
      state.prescription = prescriptionRes.data.data;

      addResult("F.4", "Doctor saves note, summary, and prescription", true);
    } catch (error) {
      addResult("F.4", "Doctor saves note, summary, and prescription", false, formatError(error));
    }

    // G. Completion
    try {
      const completeRes = await doctorApi.post(
        `/consultations/${state.consultation.consultationId}/complete-session`,
        {
          summary: "Strict Step5 final completion summary"
        }
      );
      state.consultation = completeRes.data.data;
      addResult("G.1", "Doctor completes consultation in progress", true, state.consultation.status);
    } catch (error) {
      addResult("G.1", "Doctor completes consultation in progress", false, formatError(error));
      throw error;
    }

    try {
      const consultationRes = await doctorApi.get(
        `/consultations/${state.consultation.consultationId}`
      );
      const queueRes = await adminApi.get(`/queue/${state.queueEntry._id}`);
      const visitRes = await nurseApi.get(
        `/visits/consultation/${state.consultation.consultationId}`
      );

      const consultationStatus = consultationRes.data.data?.status;
      const queueStatus = queueRes.data.data?.status;
      const visitStatus = visitRes.data.data?.status;

      if (
        consultationStatus !== "completed" ||
        queueStatus !== "completed" ||
        visitStatus !== "completed"
      ) {
        throw new Error(
          `Statuses => consultation:${consultationStatus}, queue:${queueStatus}, visit:${visitStatus}`
        );
      }

      addResult("G.2", "Consultation, queue, and visit finalize as completed", true);
    } catch (error) {
      addResult("G.2", "Consultation, queue, and visit finalize as completed", false, formatError(error));
    }

    try {
      const nurseNotifications = await nurseApi.get("/notifications");
      const found = hasNotificationForConsultation(
        nurseNotifications.data.data || [],
        state.consultation.consultationId
      );
      if (!found) {
        throw new Error("No nurse notification tied to consultation completion");
      }
      addResult("G.3", "Nurse receives completion notification", true);
    } catch (error) {
      addResult("G.3", "Nurse receives completion notification", false, formatError(error));
    }

    addSkipped(
      "G.4",
      "Dashboard auto-refresh and patient timeline UI refresh",
      "Manual socket/UI observation required"
    );

    // H. Post-session records
    try {
      const consultationHistoryRes = await adminApi.get("/consultations", {
        params: { patientId: state.patient.patientId }
      });
      const prescriptionsRes = await adminApi.get(
        `/prescriptions/patient/${state.patient.patientId}`
      );
      const filesRes = await adminApi.get(`/files/patient/${state.patient.patientId}`);

      const hasConsultation = hasCompletedConsultation(
        consultationHistoryRes.data.data || [],
        state.consultation.consultationId
      );
      const hasPrescription = hasPrescriptionForConsultation(
        prescriptionsRes.data.data || [],
        state.consultation.consultationId
      );
      const hasFile =
        !state.uploadedFile ||
        (filesRes.data.data || []).some((file) => file._id === state.uploadedFile._id);

      if (!hasConsultation || !hasPrescription || !hasFile) {
        throw new Error(
          `Record checks => consultation:${hasConsultation}, prescription:${hasPrescription}, file:${hasFile}`
        );
      }

      addResult("H.1", "Consultation/prescription/file history is available", true);
    } catch (error) {
      addResult("H.1", "Consultation/prescription/file history is available", false, formatError(error));
    }

    try {
      await adminApi.get(`/patients/${state.patient.patientId}`);
      await nurseApi.get(`/patients/${state.patient.patientId}`);
      await doctorApi.get(`/patients/${state.patient.patientId}`);
      addResult("H.2", "Patient folder opens from admin, nurse, and doctor access", true);
    } catch (error) {
      addResult("H.2", "Patient folder opens from admin, nurse, and doctor access", false, formatError(error));
    }

    addSkipped(
      "H.3",
      "CSV/PDF button behavior in browser",
      "Manual UI export click test required"
    );

    // I. Role safety
    try {
      await doctorApi.patch(`/users/${state.nurseProfile.userId}`, {
        fullName: "Unauthorized Edit Attempt"
      });
      addResult("I.1", "Doctor cannot edit unrelated staff", false, "Expected HTTP 403");
    } catch (error) {
      if (error?.response?.status === 403) {
        addResult("I.1", "Doctor cannot edit unrelated staff", true);
      } else {
        addResult("I.1", "Doctor cannot edit unrelated staff", false, formatError(error));
      }
    }

    try {
      await nurseApi.post("/admin/staff", {
        hospitalId: HOSPITAL_ID,
        fullName: "Blocked User",
        email: `blocked-${uniqueSuffix}@demo.hrcs.com`,
        phoneNumber: "08099999999",
        role: "nurse",
        gender: "other",
        password: "Password123!"
      });
      addResult("I.2", "Nurse cannot access admin-only endpoints", false, "Expected HTTP 403");
    } catch (error) {
      if (error?.response?.status === 403) {
        addResult("I.2", "Nurse cannot access admin-only endpoints", true);
      } else {
        addResult("I.2", "Nurse cannot access admin-only endpoints", false, formatError(error));
      }
    }

    try {
      await adminApi.get("/queue", { params: { hospitalId: HOSPITAL_ID } });
      await adminApi.get("/consultations", { params: { hospitalId: HOSPITAL_ID } });
      await adminApi.get("/patients", { params: { hospitalId: HOSPITAL_ID } });
      addResult("I.3", "Admin can review queue/consultations/patients", true);
    } catch (error) {
      addResult("I.3", "Admin can review queue/consultations/patients", false, formatError(error));
    }

    try {
      await adminApi.patch(`/users/${state.doctorProfile.userId}/active-state`, {
        isActive: false
      });

      let loginBlocked = false;
      try {
        await login(DEMO.doctor.email, DEMO.doctor.password);
      } catch (error) {
        loginBlocked = true;
      }

      await adminApi.patch(`/users/${state.doctorProfile.userId}/active-state`, {
        isActive: true
      });

      if (!loginBlocked) {
        addResult(
          "I.4",
          "Inactive users are blocked from login",
          false,
          "Doctor login still succeeds after user-service deactivate"
        );
      } else {
        addResult("I.4", "Inactive users are blocked from login", true);
      }
    } catch (error) {
      addResult("I.4", "Inactive users are blocked from login", false, formatError(error));
    }
  } catch (fatalError) {
    console.error(`[FATAL] Step 5 checklist interrupted: ${formatError(fatalError)}`);
  } finally {
    const passed = results.filter((item) => item.pass === true).length;
    const failed = results.filter((item) => item.pass === false).length;
    const skipped = results.filter((item) => item.pass === null).length;

    console.log("");
    console.log("==== STRICT STEP 5 SUMMARY ====");
    console.log(`Total checks: ${results.length}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Skipped (manual): ${skipped}`);

    if (failed > 0) {
      console.log("");
      console.log("Failed checks:");
      results
        .filter((item) => item.pass === false)
        .forEach((item) => {
          console.log(`- ${item.id} ${item.title}: ${item.detail}`);
        });
    }

    if (skipped > 0) {
      console.log("");
      console.log("Manual checks still required:");
      results
        .filter((item) => item.pass === null)
        .forEach((item) => {
          console.log(`- ${item.id} ${item.title}: ${item.detail}`);
        });
    }

    process.exit(failed > 0 ? 1 : 0);
  }
};

run();
