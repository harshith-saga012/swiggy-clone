import type { Request, Response } from 'express';
import { sendOtp, verifyOtp } from '../services/auth.service.js';

export async function sendOtpController(request: Request, response: Response) {
  const { phone } = request.body as { phone?: string };

  if (!phone) {
    return response.status(400).json({ message: 'Phone number is required' });
  }

  return response.json(await sendOtp(phone));
}

export async function verifyOtpController(request: Request, response: Response) {
  const { phone, otp, role } = request.body as {
    phone?: string;
    otp?: string;
    role?: 'customer' | 'seller' | 'delivery' | 'admin';
  };

  if (!phone || !otp) {
    return response.status(400).json({ message: 'Phone and OTP are required' });
  }

  try {
    return response.json(await verifyOtp(phone, otp, role));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'OTP verification failed';
    return response.status(400).json({ message });
  }
}
