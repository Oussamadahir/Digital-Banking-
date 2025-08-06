export interface User {
  id?: number;
  username: string;
  email: string;
  password?: string;
  roles?: string[];
}

export interface AuthRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  role: string; // Changed from roles: string[] to role: string to match backend
}
