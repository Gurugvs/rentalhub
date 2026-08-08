import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/admin/dashboard').then(({ data }) => setData(data.data)); }, []);
  if (!data) return <p>Loading dashboard...</p>;
  return <div className='space-y-4'><h1 className='text-2xl font-bold'>Admin Dashboard</h1><div className='grid md:grid-cols-4 gap-3'>{Object.entries(data).filter(([,v])=>typeof v==='number').map(([k,v])=><div className='card p-4' key={k}><p className='text-sm text-slate-600 capitalize'>{k}</p><p className='text-2xl font-bold'>{v}</p></div>)}</div></div>;
}
