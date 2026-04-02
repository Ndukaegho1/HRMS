import { UserModel } from "../models/user.model";
import type { IUserDocument } from "../models/user.model";
import {
  CreateUserInput,
  UpdateAvailabilityInput,
  UpdateUserInput
} from "../validators/user.validator";

type RoleFilter = "admin" | "doctor" | "nurse";

type ServiceError = Error & { status?: number };

const createServiceError = (message: string, status: number): ServiceError => {
  const error = new Error(message) as ServiceError;
  error.status = status;
  return error;
};

export class UserService {
  async createUser(payload: CreateUserInput): Promise<IUserDocument> {
    const existing = await UserModel.findOne({
      $or: [{ userId: payload.userId }, { email: payload.email }]
    });

    if (existing) {
      throw createServiceError("User with this ID or email already exists", 409);
    }

    const user = await UserModel.create({
      ...payload,
      isActive: true,
      isOnline: false
    });

    return user;
  }

  async getUsersByHospital(hospitalId: string): Promise<IUserDocument[]> {
    return UserModel.find({ hospitalId })
      .sort({ createdAt: -1 })
      .lean<IUserDocument[]>();
  }

  async getUsersByRole(
    hospitalId: string,
    role: RoleFilter
  ): Promise<IUserDocument[]> {
    return UserModel.find({ hospitalId, role })
      .sort({ createdAt: -1 })
      .lean<IUserDocument[]>();
  }

  async getUserByUserId(userId: string): Promise<IUserDocument | null> {
    return UserModel.findOne({ userId }).lean<IUserDocument | null>();
  }

  async updateUser(
    userId: string,
    payload: UpdateUserInput
  ): Promise<IUserDocument | null> {
    return UserModel.findOneAndUpdate({ userId }, payload, {
      new: true,
      runValidators: true
    }).lean<IUserDocument | null>();
  }

  async updateAvailability(
    userId: string,
    payload: UpdateAvailabilityInput
  ): Promise<IUserDocument | null> {
    return UserModel.findOneAndUpdate(
      { userId, role: "doctor" },
      { isOnline: payload.isOnline },
      {
        new: true,
        runValidators: true
      }
    ).lean<IUserDocument | null>();
  }
}

export const userService = new UserService();
