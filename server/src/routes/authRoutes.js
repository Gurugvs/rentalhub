import { Router } from 'express';
import { body } from 'express-validator';
import {
  register,
  verifyOtp,
  resendOtp,
  login,
  forgotPassword,
  resetPassword,
  logout,
} from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post('/register', [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 6 })], validate, register);
router.post('/verify-otp', [body('email').isEmail(), body('otp').isLength({ min: 6, max: 6 })], validate, verifyOtp);
router.post('/resend-otp', [body('email').isEmail()], validate, resendOtp);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validate, login);
router.post('/forgot-password', [body('email').isEmail()], validate, forgotPassword);
router.post('/reset-password', [body('token').notEmpty(), body('password').isLength({ min: 6 })], validate, resetPassword);
router.post('/logout', logout);

export default router;
