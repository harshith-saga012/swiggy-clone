import { randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { type Role, type User } from '../data/store.js';
import { deleteOtpSession, findUserByPhoneAndRole, getOtpSession, saveOtpSession, upsertUser } from '../repositories/identity.repository.js';
import { sendOtpMessage } from '../providers/otp.provider.js';

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function generateToken(user: User) {
  return jwt.sign({ userId: user.id, role: user.role }, env.jwtSecret, { expiresIn: '7d' });
}

export async function sendOtp(phone: string) {
  const otp = generateOtp();
  await saveOtpSession({
    phone,
    otp,
    expiresAt: Date.now() + env.otpTtlMs
  });

  await sendOtpMessage(phone, otp);

  return {
    phone,
    otp,
    message: 'OTP generated for development mode'
  };
}

export async function verifyOtp(phone: string, otp: string, role: Role = 'customer') {
  const session = await getOtpSession(phone);

  if (!session) {
    throw new Error('OTP session not found');
  }

  if (session.expiresAt < Date.now()) {
    await deleteOtpSession(phone);
    throw new Error('OTP expired');
  }

  if (session.otp !== otp) {
    throw new Error('Invalid OTP');
  }

  await deleteOtpSession(phone);

  let user = await findUserByPhoneAndRole(phone, role);

  if (!user) {
    user = {
      id: randomUUID(),
      name: role === 'customer' ? 'Customer' : role === 'seller' ? 'Seller' : role === 'delivery' ? 'Delivery Partner' : 'Admin',
      phone,
      role,
      isApproved: role === 'customer' || role === 'admin'
    };
    user = await upsertUser(user);
  }

  return {
    user,
    token: generateToken(user)
  };
}
