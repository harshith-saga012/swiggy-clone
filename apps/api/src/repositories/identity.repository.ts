import mongoose from 'mongoose';
import { OtpModel, UserModel } from '../models/index.js';
import type { OtpSession, Role, User } from '../data/store.js';

function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

function mapUserDocument(document: { _id: unknown; name: string; phone: string; role: Role; isApproved: boolean }): User {
  return {
    id: String(document._id),
    name: document.name,
    phone: document.phone,
    role: document.role,
    isApproved: document.isApproved
  };
}

export async function listUsers() {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for user data');
  }

  const documents = await UserModel.find().lean();
  return documents.map((document) => mapUserDocument(document as { _id: unknown; name: string; phone: string; role: Role; isApproved: boolean }));
}

export async function findUserByPhoneAndRole(phone: string, role: Role) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for user data');
  }

  const document = await UserModel.findOne({ phone, role }).lean();

  if (!document) {
    return undefined;
  }

  return mapUserDocument(document as { _id: unknown; name: string; phone: string; role: Role; isApproved: boolean });
}

export async function upsertUser(user: User) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for user data');
  }

  const document = await UserModel.findOneAndUpdate(
    { phone: user.phone, role: user.role },
    {
      $set: {
        name: user.name,
        phone: user.phone,
        role: user.role,
        isApproved: user.isApproved
      }
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  ).lean();

  return mapUserDocument(document as { _id: unknown; name: string; phone: string; role: Role; isApproved: boolean });
}

export async function saveOtpSession(session: OtpSession) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for OTP data');
  }

  await OtpModel.findOneAndUpdate(
    { phone: session.phone },
    {
      phone: session.phone,
      otp: session.otp,
      expiresAt: new Date(session.expiresAt)
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}

export async function getOtpSession(phone: string) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for OTP data');
  }

  const document = await OtpModel.findOne({ phone }).lean();

  if (!document) {
    return undefined;
  }

  const expiresAt = new Date(document.expiresAt).getTime();

  if (expiresAt < Date.now()) {
    await OtpModel.deleteOne({ phone });
    return undefined;
  }

  return {
    phone: document.phone,
    otp: document.otp,
    expiresAt
  };
}

export async function deleteOtpSession(phone: string) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for OTP data');
  }

  await OtpModel.deleteOne({ phone });
}