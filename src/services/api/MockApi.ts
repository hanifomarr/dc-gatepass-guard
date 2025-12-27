import { AuthResponse, CheckInResponse, Visitor } from '../../types';
import { ApiService } from './ApiService';

const MOCK_VISITORS: Visitor[] = [
  {
    id: '1',
    name: 'John Doe',
    vehiclePlate: 'WpV 1234',
    visitorType: 'GUEST',
    status: 'EXPECTED',
    targetUnit: 'A-10-02',
  },
  {
    id: '2',
    name: 'Jane Smith',
    vehiclePlate: 'B 4567',
    visitorType: 'DELIVERY',
    status: 'CHECKED_IN',
    targetUnit: 'B-05-01',
    checkInTime: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
  },
];

const MOCK_USER = {
  id: 'u1',
  name: 'Guard Ali',
  username: 'guard1',
  role: 'GUARD' as const,
};

export class MockApiService implements ApiService {
  private visitors: Visitor[] = [...MOCK_VISITORS];

  private async simulateDelay(ms: number = 500) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async login(username: string, pin: string): Promise<AuthResponse> {
    await this.simulateDelay();
    if (username === 'guard' && pin === '1234') {
      return {
        token: 'mock-jwt-token',
        user: MOCK_USER,
      };
    }
    throw new Error('Invalid credentials');
  }

  async scanQrCode(code: string): Promise<CheckInResponse> {
    await this.simulateDelay();
    // Simulate valid code logic
    if (code === 'VALID_CODE') {
        const visitor = this.visitors[0];
        visitor.status = 'CHECKED_IN';
        visitor.checkInTime = new Date().toISOString();
        return {
            success: true,
            message: 'Check-in user verified',
            visitor: visitor
        }
    }
     if (code === 'INVALID_CODE') {
        return {
            success: false,
            message: 'Invalid QR Code'
        }
    }

    return {
      success: false,
      message: 'Unknown QR Code',
    };
  }

  async manualCheckIn(data: Omit<Visitor, 'id' | 'status' | 'checkInTime'>): Promise<CheckInResponse> {
    await this.simulateDelay();
    const newVisitor: Visitor = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: 'CHECKED_IN',
      checkInTime: new Date().toISOString(),
    };
    this.visitors.unshift(newVisitor); 
    return {
      success: true,
      message: 'Visitor Registered Successfully',
      visitor: newVisitor,
    };
  }

  async getVisitors(): Promise<Visitor[]> {
    await this.simulateDelay();
    return [...this.visitors];
  }

  async checkOut(visitorId: string): Promise<CheckInResponse> {
      await this.simulateDelay();
      const index = this.visitors.findIndex(v => v.id === visitorId);
      if (index !== -1) {
          this.visitors[index].status = 'CHECKED_OUT';
          this.visitors[index].checkOutTime = new Date().toISOString();
          return {
              success: true,
              message: 'Visitor Checked Out',
              visitor: this.visitors[index]
          };
      }
      return {
          success: false,
          message: 'Visitor not found'
      };
  }
}

export const api = new MockApiService();
