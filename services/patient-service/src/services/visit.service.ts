import { VisitModel, IVisitDocument } from "../models/visit.model";
import {
  CreateVisitInput,
  UpdateVisitInput
} from "../validators/visit.validator";

export class VisitService {
  async createVisit(payload: CreateVisitInput): Promise<IVisitDocument> {
    const visit = await VisitModel.create({
      ...payload,
      visitDate: payload.visitDate ?? new Date(),
      status: payload.status ?? "pending"
    });

    return visit;
  }

  async getVisitsByPatientId(patientId: string): Promise<IVisitDocument[]> {
    return VisitModel.find({ patientId })
      .sort({ visitDate: -1, createdAt: -1 })
      .lean<IVisitDocument[]>();
  }

  async getVisitByConsultationId(
    consultationId: string
  ): Promise<IVisitDocument | null> {
    return VisitModel.findOne({ consultationId }).lean<IVisitDocument | null>();
  }

  async updateVisit(
    consultationId: string,
    payload: UpdateVisitInput
  ): Promise<IVisitDocument | null> {
    return VisitModel.findOneAndUpdate({ consultationId }, payload, {
      new: true,
      runValidators: true
    }).lean<IVisitDocument | null>();
  }
}

export const visitService = new VisitService();

