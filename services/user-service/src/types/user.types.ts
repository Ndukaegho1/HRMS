export type UserRole = "admin" | "doctor" | "nurse";
export type Gender = "male" | "female" | "other";

export interface IUser {
  userId: string;
  hospitalId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: UserRole;
  gender?: Gender;
  departmentId?: string;
  specialization?: string;
  licenseNumber?: string;
  isActive: boolean;
  isOnline: boolean;
  profilePhotoUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IDepartment {
  hospitalId: string;
  name: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateUserDto {
  userId: string;
  hospitalId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: UserRole;
  gender?: Gender;
  departmentId?: string;
  specialization?: string;
  licenseNumber?: string;
  profilePhotoUrl?: string;
}

export interface UpdateUserDto {
  fullName?: string;
  phoneNumber?: string;
  gender?: Gender;
  departmentId?: string;
  specialization?: string;
  licenseNumber?: string;
  isActive?: boolean;
  isOnline?: boolean;
  profilePhotoUrl?: string;
}

export interface CreateDepartmentDto {
  hospitalId: string;
  name: string;
  description?: string;
}

export interface UpdateDepartmentDto {
  name?: string;
  description?: string;
}
