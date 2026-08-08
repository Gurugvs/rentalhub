import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Enquiries() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/owner/enquiries').then(({ data }) => setItems(data.data));
  useEffect(load, []);
  const update = async (id, status) => { await api.put(`/enquiries/${id}`, { status }); load(); };
  return <div><h1 className='text-2xl font-bold mb-4'>Owner Enquiries</h1><div className='space-y-3'>{items.map((e)=><div className='card p-4' key={e._id}><p className='font-semibold'>{e.property?.title}</p><p>{e.clientName} • {e.clientEmail}</p><p className='text-sm text-slate-600 mb-2'>{e.message}</p><div className='flex gap-2'><button className='btn-outline' onClick={()=>update(e._id,'in-progress')}>Mark In Progress</button><button className='btn-primary' onClick={()=>update(e._id,'closed')}>Close</button></div></div>)}{items.length===0&&<p>No enquiries yet.</p>}</div></div>;
}
