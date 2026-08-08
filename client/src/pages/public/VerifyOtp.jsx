import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function VerifyOtp() {
  const [params] = useSearchParams();
  const [email, setEmail] = useState(params.get('email') || '');
  const [otp, setOtp] = useState('');

  const verify = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/verify-otp', { email, otp });
      toast.success('Email verified. You can login now.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Verification failed');
    }
  };

  const resend = async () => {
    await api.post('/auth/resend-otp', { email });
    toast.success('OTP resent');
  };

  return (
    <form className='card p-6 max-w-md mx-auto space-y-3' onSubmit={verify}>
      <h1 className='text-xl font-bold'>Verify OTP</h1>
      <input className='border rounded-lg p-2 w-full' value={email} onChange={(e) => setEmail(e.target.value)} type='email' required />
      <input className='border rounded-lg p-2 w-full' value={otp} onChange={(e) => setOtp(e.target.value)} required placeholder='6-digit OTP' maxLength={6} />
      <button className='btn-primary w-full'>Verify</button>
      <button type='button' className='btn-outline w-full' onClick={resend}>Resend OTP</button>
    </form>
  );
}
