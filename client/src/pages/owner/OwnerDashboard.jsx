import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function OwnerDashboard() {
  const [stats, setStats] = useState({ total: 0, approved: 0, pending: 0, enquiries: 0 });
  useEffect(() => {
    Promise.all([api.get('/owner/properties'), api.get('/owner/enquiries')]).then(([p, e]) => {
      const properties = p.data.data;
      setStats({
        total: properties.length,
        approved: properties.filter((x) => x.status === 'approved').length,
        pending: properties.filter((x) => x.status === 'pending').length,
        enquiries: e.data.data.length,
      });
    });
  }, []);
  return <div className='space-y-4'><h1 className='text-2xl font-bold'>Owner Dashboard</h1><div className='grid md:grid-cols-4 gap-3'>{Object.entries(stats).map(([k,v])=><div className='card p-4' key={k}><p className='text-sm text-slate-600 capitalize'>{k}</p><p className='text-2xl font-bold'>{v}</p></div>)}</div></div>;
}
