export type Role = "MOA" | "Physician";

export interface UserSession {
  email: string;
  role: Role;
  rememberMe?: boolean;
}
