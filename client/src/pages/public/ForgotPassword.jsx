import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    await api.post('/auth/forgot-password', { email });
    toast.success('If account exists, reset instructions have been sent.');
  };

  return (
    <form className='card p-6 max-w-md mx-auto space-y-3' onSubmit={submit}>
      <h1 className='text-xl font-bold'>Forgot Password</h1>
      <input className='border rounded-lg p-2 w-full' type='email' required value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className='btn-primary w-full'>Send Reset Link</button>
    </form>
  );
}
