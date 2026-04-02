export const ROLES = {
  ADMIN: "admin",
  DOCTOR: "doctor",
  NURSE: "nurse"
} as const;

export const ROLE_VALUES = [ROLES.ADMIN, ROLES.DOCTOR, ROLES.NURSE] as const;

export type Role = (typeof ROLE_VALUES)[number];
