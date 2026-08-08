import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function MyEnquiries() {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get('/enquiries').then(({ data }) => setItems(data.data)); }, []);
  return <div><h1 className='text-2xl font-bold mb-4'>My Enquiries</h1><div className='space-y-3'>{items.map((e)=><div className='card p-4' key={e._id}><p className='font-semibold'>{e.property?.title}</p><p>Status: {e.status}</p><p className='text-sm text-slate-600'>{e.message}</p></div>)}{items.length===0&&<p>No enquiries found.</p>}</div></div>;
}
