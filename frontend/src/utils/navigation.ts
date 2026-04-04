import { NavItem } from "../types/navigation";

export const navigationItems: NavItem[] = [
  {
    label: "Admin Dashboard",
    path: "/admin/dashboard",
    roles: ["admin"]
  },
  {
    label: "Doctors",
    path: "/admin/doctors",
    roles: ["admin"]
  },
  {
    label: "Nurses",
    path: "/admin/nurses",
    roles: ["admin"]
  },
  {
    label: "Departments",
    path: "/admin/departments",
    roles: ["admin"]
  },
  {
    label: "Patients",
    path: "/admin/patients",
    roles: ["admin"]
  },
  {
    label: "Queue",
    path: "/admin/queue",
    roles: ["admin"]
  },
  {
    label: "Consultations",
    path: "/admin/consultations",
    roles: ["admin"]
  },
  {
    label: "Settings",
    path: "/admin/settings",
    roles: ["admin"]
  },
  {
    label: "Doctor Dashboard",
    path: "/doctor/dashboard",
    roles: ["doctor"]
  },
  {
    label: "Assigned Queue",
    path: "/doctor/queue",
    roles: ["doctor"]
  },
  {
    label: "Doctor Profile",
    path: "/doctor/profile",
    roles: ["doctor"]
  },
  {
    label: "Nurse Dashboard",
    path: "/nurse/dashboard",
    roles: ["nurse"]
  },
  {
    label: "Register Patient",
    path: "/nurse/patients/register",
    roles: ["nurse"]
  },
  {
    label: "Patient Queue",
    path: "/nurse/queue",
    roles: ["nurse"]
  },
  {
    label: "Consultation Room",
    path: "/nurse/consultation",
    roles: ["nurse"]
  },
  {
    label: "Uploads",
    path: "/nurse/uploads",
    roles: ["nurse"]
  }
];
