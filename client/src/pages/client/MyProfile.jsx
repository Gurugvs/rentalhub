import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function MyProfile() {
  const [form, setForm] = useState({ name: '', phone: '' });
  useEffect(() => { api.get('/users/profile').then(({ data }) => setForm({ name: data.data.name || '', phone: data.data.phone || '' })); }, []);
  const submit = async (e) => { e.preventDefault(); await api.put('/users/profile', form); toast.success('Profile updated'); };
  return <form className='card p-5 max-w-lg space-y-3' onSubmit={submit}><h1 className='text-xl font-bold'>My Profile</h1><input className='border rounded-lg p-2 w-full' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /><input className='border rounded-lg p-2 w-full' value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /><button className='btn-primary'>Save</button></form>;
}
