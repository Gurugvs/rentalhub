import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.data.token, data.data.user);
      toast.success('Welcome back');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form className='card p-6 max-w-md mx-auto space-y-3' onSubmit={submit}>
      <h1 className='text-xl font-bold'>Login</h1>
      <input className='border rounded-lg p-2 w-full' placeholder='Email' type='email' required onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className='border rounded-lg p-2 w-full' placeholder='Password' type='password' required onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className='btn-primary w-full'>Login</button>
      <Link to='/forgot-password' className='text-sm text-blue-600'>Forgot password?</Link>
    </form>
  );
}
