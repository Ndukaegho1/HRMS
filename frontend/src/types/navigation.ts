import { UserRole } from "./auth";

export interface NavItem {
  label: string;
  path: string;
  roles: UserRole[];
}
