import { Router } from 'express';
import { sendOtpController, verifyOtpController } from '../controllers/auth.controller.js';

export const authRouter = Router();

authRouter.post('/send-otp', sendOtpController);
authRouter.post('/verify-otp', verifyOtpController);
