export type UserRole = 'GUARD' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
}

export interface Visitor {
  id: string;
  name: string;
  vehiclePlate: string;
  visitorType: 'GUEST' | 'DELIVERY' | 'CONTRACTOR' | 'FAMILY';
  mobileNumber?: string;
  status: 'EXPECTED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'EXPIRED';
  targetUnit: string;
  checkInTime?: string;
  checkOutTime?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface CheckInResponse {
  success: boolean;
  message: string;
  visitor?: Visitor;
}
