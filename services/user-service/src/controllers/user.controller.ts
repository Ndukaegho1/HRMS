import { NextFunction, Request, Response } from "express";
import { userService } from "../services/user.service";
import {
  createUserSchema,
  updateAvailabilitySchema,
  updateUserSchema
} from "../validators/user.validator";

export class UserController {
  async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createUserSchema.parse(req.body);
      const user = await userService.createUser(payload);

      return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const hospitalId = req.query.hospitalId as string;
      const role = req.query.role as "admin" | "doctor" | "nurse" | undefined;

      if (!hospitalId) {
        return res.status(400).json({
          success: false,
          message: "hospitalId query parameter is required"
        });
      }

      const users = role
        ? await userService.getUsersByRole(hospitalId, role)
        : await userService.getUsersByHospital(hospitalId);

      return res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: users
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = String(req.params.userId);
      const user = await userService.getUserByUserId(userId);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = String(req.params.userId);
      const payload = updateUserSchema.parse(req.body);
      const user = await userService.updateUser(userId, payload);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async updateAvailability(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = String(req.params.userId);
      const payload = updateAvailabilitySchema.parse(req.body);
      const user = await userService.updateAvailability(userId, payload);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Doctor not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Doctor availability updated successfully",
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
