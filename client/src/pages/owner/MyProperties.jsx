import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function MyProperties() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/owner/properties').then(({ data }) => setItems(data.data));
  useEffect(load, []);

  const remove = async (id) => { await api.delete(`/properties/${id}`); load(); };

  return <div><div className='flex justify-between items-center mb-4'><h1 className='text-2xl font-bold'>My Properties</h1><Link className='btn-primary' to='/owner/properties/new'>Add Property</Link></div><div className='space-y-3'>{items.map((p)=><div className='card p-4 flex justify-between' key={p._id}><div><p className='font-semibold'>{p.title}</p><p className='text-sm text-slate-600'>{p.status}</p></div><div className='flex gap-2'><Link className='btn-outline' to={`/owner/properties/${p._id}/edit`}>Edit</Link><button className='btn-outline' onClick={()=>remove(p._id)}>Delete</button></div></div>)}{items.length===0&&<p>No properties yet.</p>}</div></div>;
}
