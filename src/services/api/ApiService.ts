import { AuthResponse, CheckInResponse, Visitor } from '../../types';

export interface ApiService {
  login(username: string, pin: string): Promise<AuthResponse>;
  scanQrCode(code: string): Promise<CheckInResponse>;
  manualCheckIn(visitor: Omit<Visitor, 'id' | 'status' | 'checkInTime'>): Promise<CheckInResponse>;
  getVisitors(): Promise<Visitor[]>;
  checkOut(visitorId: string): Promise<CheckInResponse>;
}
