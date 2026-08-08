import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function PendingProperties() {
  const [items, setItems] = useState([]);
  const load=()=>api.get('/admin/properties/pending').then(({ data }) => setItems(data.data));
  useEffect(load, []);
  const approve=async(id)=>{await api.put(`/admin/properties/${id}/approve`);load();};
  const reject=async(id)=>{await api.put(`/admin/properties/${id}/reject`);load();};
  return <div><h1 className='text-2xl font-bold mb-4'>Pending Properties</h1><div className='space-y-2'>{items.map((p)=><div className='card p-3 flex justify-between' key={p._id}><p>{p.title}</p><div className='flex gap-2'><button className='btn-primary' onClick={()=>approve(p._id)}>Approve</button><button className='btn-outline' onClick={()=>reject(p._id)}>Reject</button></div></div>)}{items.length===0&&<p>No pending properties.</p>}</div></div>;
}
