import twilio from 'twilio';
import { env } from '../config/env.js';

export interface OtpProviderResult {
  messageId: string;
  provider: string;
}

export async function sendOtpMessage(phone: string, otp: string): Promise<OtpProviderResult> {
  if (env.otpProvider === 'twilio') {
    if (env.twilioAccountSid && env.twilioAuthToken && env.twilioFromNumber) {
      const client = twilio(env.twilioAccountSid, env.twilioAuthToken);
      await client.messages.create({
        from: env.twilioFromNumber,
        to: phone,
        body: `Your Swiggy OTP is ${otp}. It expires in 5 minutes.`
      });
    }

    return {
      messageId: `twilio-${phone}-${Date.now()}`,
      provider: 'twilio'
    };
  }

  if (env.otpProvider === 'firebase') {
    return {
      messageId: `firebase-${phone}-${Date.now()}`,
      provider: 'firebase'
    };
  }

  return {
    messageId: `dev-${phone}-${otp}`,
    provider: 'dev'
  };
}