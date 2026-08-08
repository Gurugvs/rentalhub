import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, RotateCcw, ArrowRight, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const VerifyOtpPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { verifyOtp, resendOtp, unverifiedEmail } = useAuth();
  const { toast } = useToast();

  const email = location.state?.email || unverifiedEmail || '';
  const devOtp = location.state?.devOtp;

  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 mins (600s)

  const inputRefs = useRef([]);

  // 10-Minute Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  // Pre-fill or auto focus
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleDigitChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1); // only single digit
    setOtpDigits(newDigits);

    // Auto-advance to next input
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split('');
      setOtpDigits(digits);
      if (inputRefs.current[5]) {
        inputRefs.current[5].focus();
      }
    }
  };

  const handleVerify = async (e) => {
    if (e) e.preventDefault();
    const otp = otpDigits.join('');

    if (otp.length !== 6) {
      toast.error('Please enter all 6 digits of the verification code.');
      return;
    }

    if (!email) {
      toast.error('Email address missing. Please register or log in again.');
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      const res = await verifyOtp(email, otp);
      toast.success(res.message || 'Account verified successfully!');

      if (res.user?.role === 'admin') {
        navigate('/admin');
      } else if (res.user?.role === 'owner') {
        navigate('/owner');
      } else {
        navigate('/explore');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid or expired OTP code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      toast.error('Please provide your email address');
      return;
    }

    try {
      setResending(true);
      const res = await resendOtp(email);
      toast.success(res.message || 'New OTP has been sent to your email.');
      setTimeLeft(600);
      setOtpDigits(['', '', '', '', '', '']);
      if (inputRefs.current[0]) inputRefs.current[0].focus();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to resend OTP.');
    } finally {
      setResending(false);
    }
  };

  const formatTimer = (seconds) => {
    if (seconds <= 0) return 'Expired';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-7 bg-white dark:bg-dark-800 p-8 sm:p-10 rounded-3xl shadow-airbnb border border-slate-200/80 dark:border-slate-700/80 text-center">
        
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-brand-500 shadow-md mb-1">
          <ShieldCheck className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Verify Your Email
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            We sent a 6-digit verification code to <span className="font-semibold text-slate-800 dark:text-slate-200">{email || 'your registered email'}</span>
          </p>
        </div>

        {/* Development Helper Hint if in dev */}
        {devOtp && (
          <div className="p-3 bg-brand-50 dark:bg-brand-950/50 rounded-xl border border-brand-200 dark:border-brand-800 text-xs font-mono text-brand-700 dark:text-brand-300">
            <span>Dev Simulator OTP: </span>
            <button
              onClick={() => {
                setOtpDigits(devOtp.split(''));
              }}
              className="font-bold underline ml-1"
            >
              [ Auto-fill {devOtp} ]
            </button>
          </div>
        )}

        {/* 6-Digit OTP Input Grid */}
        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center gap-2 sm:gap-3">
            {otpDigits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-12 h-14 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-black bg-slate-50 dark:bg-dark-700 border-2 border-slate-200 dark:border-slate-600 rounded-2xl focus:border-brand-500 focus:ring-4 focus:ring-brand-500/20 focus:outline-none dark:text-white transition"
              />
            ))}
          </div>

          {/* Countdown & Resend */}
          <div className="flex items-center justify-between text-xs px-2">
            <span className="text-slate-500 dark:text-slate-400">
              {timeLeft > 0 ? (
                <>Expires in: <strong className="text-brand-500">{formatTimer(timeLeft)}</strong></>
              ) : (
                <strong className="text-rose-500">OTP Expired — please resend</strong>
              )}
            </span>

            <button
              type="button"
              onClick={handleResend}
              disabled={resending || (timeLeft > 0 && timeLeft > 540)}
              className="font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1 disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Resend OTP</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-brand-500 hover:bg-brand-600 shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition active:scale-98 disabled:opacity-50"
          >
            {loading ? (
              <span>Verifying Code...</span>
            ) : (
              <>
                <span>Verify & Activate Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="text-xs text-slate-400">
          Didn't receive an email? Check your spam folder or{' '}
          <Link to="/login" className="text-brand-500 hover:underline font-medium">
            Try a different email
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpPage;
