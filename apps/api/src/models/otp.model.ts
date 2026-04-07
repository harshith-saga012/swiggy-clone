import mongoose, { Schema, model } from 'mongoose';

export interface OtpDocument {
  phone: string;
  otp: string;
  expiresAt: Date;
}

const otpSchema = new Schema<OtpDocument>(
  {
    phone: { type: String, required: true, index: true },
    otp: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } }
  },
  { timestamps: true }
);

export const OtpModel = (mongoose.models.Otp as mongoose.Model<OtpDocument>) ?? model<OtpDocument>('Otp', otpSchema);