import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'client' });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      toast.success('Registered. Verify OTP now.');
      navigate(`/verify-otp?email=${encodeURIComponent(form.email)}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form className='card p-6 max-w-md mx-auto space-y-3' onSubmit={submit}>
      <h1 className='text-xl font-bold'>Create account</h1>
      <input className='border rounded-lg p-2 w-full' placeholder='Name' required onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className='border rounded-lg p-2 w-full' placeholder='Email' type='email' required onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className='border rounded-lg p-2 w-full' placeholder='Password' type='password' required onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <select className='border rounded-lg p-2 w-full' onChange={(e) => setForm({ ...form, role: e.target.value })}><option value='client'>Client</option><option value='owner'>Owner</option></select>
      <button className='btn-primary w-full'>Register</button>
      <p className='text-sm'>Already have an account? <Link className='text-blue-600' to='/login'>Login</Link></p>
    </form>
  );
}
