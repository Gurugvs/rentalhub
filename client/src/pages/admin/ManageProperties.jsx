import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ManageProperties() {
  const [items, setItems] = useState([]);
  const load=()=>api.get('/admin/properties').then(({ data }) => setItems(data.data));
  useEffect(load, []);
  const remove=async(id)=>{await api.delete(`/admin/properties/${id}`);load();};
  return <div><h1 className='text-2xl font-bold mb-4'>Manage Properties</h1><div className='space-y-2'>{items.map((p)=><div className='card p-3 flex justify-between' key={p._id}><p>{p.title} • {p.status}</p><button className='btn-outline' onClick={()=>remove(p._id)}>Delete</button></div>)}</div></div>;
}
