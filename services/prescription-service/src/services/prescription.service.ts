import {
  PrescriptionModel,
  IPrescriptionDocument
} from "../models/prescription.model";
import {
  CreatePrescriptionInput,
  UpdatePrescriptionInput
} from "../validators/prescription.validator";

export class PrescriptionService {
  async createPrescription(
    payload: CreatePrescriptionInput
  ): Promise<IPrescriptionDocument> {
    const prescription = await PrescriptionModel.create({
      ...payload,
      issuedAt: payload.issuedAt ?? new Date()
    });

    return prescription;
  }

  async getPrescriptionsByPatientId(
    patientId: string
  ): Promise<IPrescriptionDocument[]> {
    return PrescriptionModel.find({ patientId })
      .sort({ createdAt: -1 })
      .lean<IPrescriptionDocument[]>();
  }

  async getPrescriptionByConsultationId(
    consultationId: string
  ): Promise<IPrescriptionDocument | null> {
    return PrescriptionModel.findOne({ consultationId }).lean<IPrescriptionDocument | null>();
  }

  async updatePrescription(
    id: string,
    payload: UpdatePrescriptionInput
  ): Promise<IPrescriptionDocument | null> {
    return PrescriptionModel.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    }).lean<IPrescriptionDocument | null>();
  }

  async deletePrescription(id: string): Promise<IPrescriptionDocument | null> {
    return PrescriptionModel.findByIdAndDelete(id).lean<IPrescriptionDocument | null>();
  }
}

export const prescriptionService = new PrescriptionService();
