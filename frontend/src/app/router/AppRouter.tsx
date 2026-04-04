import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthLayout } from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import { PlainLayout } from "../layouts/PlainLayout";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import { LoginPage } from "../../pages/auth/LoginPage";
import { ForgotPasswordPage } from "../../pages/auth/ForgotPasswordPage";
import { ResetPasswordPage } from "../../pages/auth/ResetPasswordPage";
import { AdminDashboardPage } from "../../pages/admin/AdminDashboardPage";
import { DoctorsPage } from "../../pages/admin/DoctorsPage";
import { NursesPage } from "../../pages/admin/NursesPage";
import { DepartmentsPage } from "../../pages/admin/DepartmentsPage";
import { AdminConsultationsPage } from "../../pages/admin/AdminConsultationsPage";
import { AdminQueuePage } from "../../pages/admin/AdminQueuePage";
import { PatientsPage } from "../../pages/admin/PatientsPage";
import { SettingsPage } from "../../pages/admin/SettingsPage";
import { DoctorDashboardPage } from "../../pages/doctor/DoctorDashboardPage";
import { DoctorQueuePage } from "../../pages/doctor/DoctorQueuePage";
import { DoctorPatientFolderPage } from "../../pages/doctor/DoctorPatientFolderPage";
import { DoctorConsultationPage } from "../../pages/doctor/DoctorConsultationPage";
import { DoctorProfilePage } from "../../pages/doctor/DoctorProfilePage";
import { NurseDashboardPage } from "../../pages/nurse/NurseDashboardPage";
import { RegisterPatientPage } from "../../pages/nurse/RegisterPatientPage";
import { NurseQueuePage } from "../../pages/nurse/NurseQueuePage";
import { NursePatientFolderPage } from "../../pages/nurse/NursePatientFolderPage";
import { NurseConsultationPage } from "../../pages/nurse/NurseConsultationPage";
import NurseConsultationRoomPage from "../../pages/nurse/NurseConsultationRoomPage";
import { UploadsPage } from "../../pages/nurse/UploadsPage";
import { HomePage } from "../../pages/shared/HomePage";
import { UnauthorizedPage } from "../../pages/shared/UnauthorizedPage";
import { NotFoundPage } from "../../pages/shared/NotFoundPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/home"
          element={
            <PlainLayout>
              <HomePage />
            </PlainLayout>
          }
        />
        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <AuthLayout>
              <ForgotPasswordPage />
            </AuthLayout>
          }
        />
        <Route
          path="/reset-password"
          element={
            <AuthLayout>
              <ResetPasswordPage />
            </AuthLayout>
          }
        />
        <Route
          path="/unauthorized"
          element={
            <PlainLayout>
              <UnauthorizedPage />
            </PlainLayout>
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="doctors" element={<DoctorsPage />} />
              <Route path="nurses" element={<NursesPage />} />
              <Route path="departments" element={<DepartmentsPage />} />
              <Route path="queue" element={<AdminQueuePage />} />
              <Route path="patients" element={<PatientsPage />} />
              <Route path="consultations" element={<AdminConsultationsPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>
          </Route>

          <Route path="/doctor" element={<RoleRoute allowedRoles={["doctor"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="dashboard" element={<DoctorDashboardPage />} />
              <Route path="queue" element={<DoctorQueuePage />} />
              <Route path="patients/:patientId" element={<DoctorPatientFolderPage />} />
              <Route path="patients" element={<Navigate to="/doctor/queue" replace />} />
              <Route
                path="consultations/:consultationId"
                element={<DoctorConsultationPage />}
              />
              <Route path="consultation" element={<Navigate to="/doctor/queue" replace />} />
              <Route path="profile" element={<DoctorProfilePage />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>
          </Route>

          <Route path="/nurse" element={<RoleRoute allowedRoles={["nurse"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="dashboard" element={<NurseDashboardPage />} />
              <Route path="patients/register" element={<RegisterPatientPage />} />
              <Route path="register-patient" element={<Navigate to="/nurse/patients/register" replace />} />
              <Route path="queue" element={<NurseQueuePage />} />
              <Route path="patients/:patientId" element={<NursePatientFolderPage />} />
              <Route path="patients" element={<Navigate to="/nurse/queue" replace />} />
              <Route path="consultation" element={<NurseConsultationPage />} />
              <Route
                path="consultations/:consultationId/room"
                element={<NurseConsultationRoomPage />}
              />
              <Route path="uploads" element={<UploadsPage />} />
              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>
          </Route>
        </Route>

        <Route
          path="*"
          element={
            <PlainLayout>
              <NotFoundPage />
            </PlainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
