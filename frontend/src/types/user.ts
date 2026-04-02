export type UserRole = "admin" | "doctor" | "nurse";
export type Gender = "male" | "female" | "other";

export interface User {
  _id?: string;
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
  createdAt?: string;
  updatedAt?: string;
}

export interface Department {
  _id?: string;
  hospitalId: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Hospital {
  _id?: string;
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
  logoUrl?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}
