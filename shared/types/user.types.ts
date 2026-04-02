import type { Role } from "../constants/roles";

export interface User {
  _id?: string;
  hospitalId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: Role;
  gender?: "male" | "female" | "other";
  departmentId?: string;
  specialization?: string;
  licenseNumber?: string;
  isActive: boolean;
  isOnline: boolean;
  profilePhotoUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Department {
  _id?: string;
  hospitalId: string;
  name: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Hospital {
  _id?: string;
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
  logoUrl?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateUserDto {
  hospitalId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: Role;
  departmentId?: string;
  specialization?: string;
  licenseNumber?: string;
}

export interface UpdateUserDto {
  fullName?: string;
  phoneNumber?: string;
  departmentId?: string;
  specialization?: string;
  licenseNumber?: string;
  isActive?: boolean;
  isOnline?: boolean;
}

