import { NextFunction, Request, Response } from "express";
import { departmentService } from "../services/department.service";
import {
  createDepartmentSchema,
  updateDepartmentSchema
} from "../validators/department.validator";

export class DepartmentController {
  async createDepartment(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createDepartmentSchema.parse(req.body);
      const department = await departmentService.createDepartment(payload);

      return res.status(201).json({
        success: true,
        message: "Department created successfully",
        data: department
      });
    } catch (error) {
      next(error);
    }
  }

  async getDepartments(req: Request, res: Response, next: NextFunction) {
    try {
      const hospitalId = req.query.hospitalId as string;

      if (!hospitalId) {
        return res.status(400).json({
          success: false,
          message: "hospitalId query parameter is required"
        });
      }

      const departments = await departmentService.getDepartmentsByHospital(hospitalId);

      return res.status(200).json({
        success: true,
        message: "Departments fetched successfully",
        data: departments
      });
    } catch (error) {
      next(error);
    }
  }

  async updateDepartment(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const payload = updateDepartmentSchema.parse(req.body);
      const department = await departmentService.updateDepartment(id, payload);

      if (!department) {
        return res.status(404).json({
          success: false,
          message: "Department not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Department updated successfully",
        data: department
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteDepartment(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const department = await departmentService.deleteDepartment(id);

      if (!department) {
        return res.status(404).json({
          success: false,
          message: "Department not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Department deleted successfully",
        data: department
      });
    } catch (error) {
      next(error);
    }
  }
}

export const departmentController = new DepartmentController();
