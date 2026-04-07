import mongoose, { Schema, model } from 'mongoose';
import type { Role } from '../data/store.js';

export interface UserDocument {
  name: string;
  phone: string;
  role: Role;
  isApproved: boolean;
}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true, index: true },
    role: { type: String, required: true, enum: ['customer', 'seller', 'delivery', 'admin'] },
    isApproved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const UserModel = (mongoose.models.User as mongoose.Model<UserDocument>) ?? model<UserDocument>('User', userSchema);