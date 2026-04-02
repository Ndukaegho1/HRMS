import { DepartmentModel, IDepartmentDocument } from "../models/department.model";
import {
  CreateDepartmentInput,
  UpdateDepartmentInput
} from "../validators/department.validator";

type ServiceError = Error & { status?: number };

const createServiceError = (message: string, status: number): ServiceError => {
  const error = new Error(message) as ServiceError;
  error.status = status;
  return error;
};

export class DepartmentService {
  async createDepartment(
    payload: CreateDepartmentInput
  ): Promise<IDepartmentDocument> {
    const existing = await DepartmentModel.findOne({
      hospitalId: payload.hospitalId,
      name: payload.name
    });

    if (existing) {
      throw createServiceError("Department already exists in this hospital", 409);
    }

    return DepartmentModel.create(payload);
  }

  async getDepartmentsByHospital(
    hospitalId: string
  ): Promise<IDepartmentDocument[]> {
    return DepartmentModel.find({ hospitalId })
      .sort({ name: 1 })
      .lean<IDepartmentDocument[]>();
  }

  async updateDepartment(
    id: string,
    payload: UpdateDepartmentInput
  ): Promise<IDepartmentDocument | null> {
    return DepartmentModel.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    }).lean<IDepartmentDocument | null>();
  }

  async deleteDepartment(id: string): Promise<IDepartmentDocument | null> {
    return DepartmentModel.findByIdAndDelete(id).lean<IDepartmentDocument | null>();
  }
}

export const departmentService = new DepartmentService();

