import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function ResetPassword() {
  const [form, setForm] = useState({ token: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/auth/reset-password', form);
    toast.success('Password reset successful');
  };

  return (
    <form className='card p-6 max-w-md mx-auto space-y-3' onSubmit={submit}>
      <h1 className='text-xl font-bold'>Reset Password</h1>
      <input className='border rounded-lg p-2 w-full' placeholder='Reset token' required onChange={(e) => setForm({ ...form, token: e.target.value })} />
      <input className='border rounded-lg p-2 w-full' placeholder='New password' type='password' required onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className='btn-primary w-full'>Reset</button>
    </form>
  );
}
