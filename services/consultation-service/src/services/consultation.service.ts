import {
  ConsultationModel,
  IConsultationDocument
} from "../models/consultation.model";
import {
  ConsultationNoteModel,
  IConsultationNoteDocument
} from "../models/consultation-note.model";
import { generateConsultationId } from "../utils/generateConsultationId";
import {
  CreateConsultationInput,
  StartConsultationInput,
  EndConsultationInput,
  UpdateConsultationSummaryInput,
  UpdateConsultationStatusInput,
  CreateConsultationNoteInput
} from "../validators/consultation.validator";

export class ConsultationService {
  async createConsultation(
    payload: CreateConsultationInput
  ): Promise<IConsultationDocument> {
    const consultationId = generateConsultationId();

    const consultation = await ConsultationModel.create({
      ...payload,
      consultationId,
      status: "waiting",
      consultationType: payload.consultationType ?? "remote"
    });

    return consultation;
  }

  async getConsultationsByHospital(
    hospitalId: string
  ): Promise<IConsultationDocument[]> {
    return ConsultationModel.find({ hospitalId })
      .sort({ createdAt: -1 })
      .lean<IConsultationDocument[]>();
  }

  async getConsultationByConsultationId(
    consultationId: string
  ): Promise<IConsultationDocument | null> {
    return ConsultationModel.findOne({ consultationId }).lean<IConsultationDocument | null>();
  }

  async getConsultationsByDoctorId(
    doctorId: string
  ): Promise<IConsultationDocument[]> {
    return ConsultationModel.find({ doctorId })
      .sort({ createdAt: -1 })
      .lean<IConsultationDocument[]>();
  }

  async startConsultation(
    consultationId: string,
    payload: StartConsultationInput
  ): Promise<IConsultationDocument | null> {
    return ConsultationModel.findOneAndUpdate(
      { consultationId },
      {
        status: "in_progress",
        startedAt: payload.startedAt ?? new Date(),
        ...(payload.videoProvider ? { videoProvider: payload.videoProvider } : {}),
        ...(payload.videoSessionId ? { videoSessionId: payload.videoSessionId } : {})
      },
      {
        new: true,
        runValidators: true
      }
    ).lean<IConsultationDocument | null>();
  }

  async endConsultation(
    consultationId: string,
    payload: EndConsultationInput
  ): Promise<IConsultationDocument | null> {
    return ConsultationModel.findOneAndUpdate(
      { consultationId },
      {
        status: "completed",
        endedAt: payload.endedAt ?? new Date(),
        ...(payload.summary ? { summary: payload.summary } : {})
      },
      {
        new: true,
        runValidators: true
      }
    ).lean<IConsultationDocument | null>();
  }

  async updateConsultationStatus(
    consultationId: string,
    payload: UpdateConsultationStatusInput
  ): Promise<IConsultationDocument | null> {
    return ConsultationModel.findOneAndUpdate(
      { consultationId },
      { status: payload.status },
      {
        new: true,
        runValidators: true
      }
    ).lean<IConsultationDocument | null>();
  }

  async updateConsultationSummary(
    consultationId: string,
    payload: UpdateConsultationSummaryInput
  ): Promise<IConsultationDocument | null> {
    return ConsultationModel.findOneAndUpdate(
      { consultationId },
      { summary: payload.summary },
      {
        new: true,
        runValidators: true
      }
    ).lean<IConsultationDocument | null>();
  }

  async createConsultationNote(
    payload: CreateConsultationNoteInput
  ): Promise<IConsultationNoteDocument> {
    const note = await ConsultationNoteModel.create(payload);
    return note;
  }

  async getConsultationNotes(
    consultationId: string
  ): Promise<IConsultationNoteDocument[]> {
    return ConsultationNoteModel.find({ consultationId })
      .sort({ createdAt: -1 })
      .lean<IConsultationNoteDocument[]>();
  }
}

export const consultationService = new ConsultationService();
