import { FilterQuery } from "mongoose";
import { PatientModel, IPatientDocument } from "../models/patient.model";
import {
  CreatePatientInput,
  UpdatePatientInput
} from "../validators/patient.validator";
import { generatePatientId } from "../utils/generatePatientId";

export class PatientService {
  async createPatient(payload: CreatePatientInput): Promise<IPatientDocument> {
    const patientId = generatePatientId();

    const patient = await PatientModel.create({
      ...payload,
      patientId
    });

    return patient;
  }

  async getPatientsByHospital(hospitalId: string): Promise<IPatientDocument[]> {
    return PatientModel.find({ hospitalId })
      .sort({ createdAt: -1 })
      .lean<IPatientDocument[]>();
  }

  async getPatientByPatientId(patientId: string): Promise<IPatientDocument | null> {
    return PatientModel.findOne({ patientId }).lean<IPatientDocument | null>();
  }

  async updatePatient(
    patientId: string,
    payload: UpdatePatientInput
  ): Promise<IPatientDocument | null> {
    return PatientModel.findOneAndUpdate({ patientId }, payload, {
      new: true,
      runValidators: true
    }).lean<IPatientDocument | null>();
  }

  async searchPatients(
    hospitalId: string,
    query: string
  ): Promise<IPatientDocument[]> {
    const filter: FilterQuery<IPatientDocument> = {
      hospitalId,
      $or: [
        { fullName: { $regex: query, $options: "i" } },
        { patientId: { $regex: query, $options: "i" } },
        { phoneNumber: { $regex: query, $options: "i" } }
      ]
    };

    return PatientModel.find(filter)
      .sort({ createdAt: -1 })
      .lean<IPatientDocument[]>();
  }
}

export const patientService = new PatientService();

