import { QueueEntryModel, IQueueEntryDocument } from "../models/queue.model";
import {
  CreateQueueEntryInput,
  AssignDoctorInput,
  UpdateQueueStatusInput
} from "../validators/queue.validator";

export class QueueService {
  async createQueueEntry(
    payload: CreateQueueEntryInput
  ): Promise<IQueueEntryDocument> {
    const entry = await QueueEntryModel.create({
      ...payload,
      priority: payload.priority ?? "normal",
      status: payload.doctorId ? "assigned" : "waiting"
    });

    return entry;
  }

  async getQueueByHospital(hospitalId: string): Promise<IQueueEntryDocument[]> {
    return QueueEntryModel.find({ hospitalId })
      .sort({ createdAt: 1 })
      .lean<IQueueEntryDocument[]>();
  }

  async getQueueByDoctor(doctorId: string): Promise<IQueueEntryDocument[]> {
    return QueueEntryModel.find({
      doctorId,
      status: { $in: ["assigned", "in_consultation"] }
    })
      .sort({ createdAt: 1 })
      .lean<IQueueEntryDocument[]>();
  }

  async getQueueEntryById(id: string): Promise<IQueueEntryDocument | null> {
    return QueueEntryModel.findById(id).lean<IQueueEntryDocument | null>();
  }

  async assignDoctor(
    id: string,
    payload: AssignDoctorInput
  ): Promise<IQueueEntryDocument | null> {
    return QueueEntryModel.findByIdAndUpdate(
      id,
      {
        doctorId: payload.doctorId,
        status: "assigned"
      },
      {
        new: true,
        runValidators: true
      }
    ).lean<IQueueEntryDocument | null>();
  }

  async updateQueueStatus(
    id: string,
    payload: UpdateQueueStatusInput
  ): Promise<IQueueEntryDocument | null> {
    return QueueEntryModel.findByIdAndUpdate(
      id,
      {
        status: payload.status
      },
      {
        new: true,
        runValidators: true
      }
    ).lean<IQueueEntryDocument | null>();
  }

  async removeQueueEntry(id: string): Promise<IQueueEntryDocument | null> {
    return QueueEntryModel.findByIdAndDelete(id).lean<IQueueEntryDocument | null>();
  }
}

export const queueService = new QueueService();
