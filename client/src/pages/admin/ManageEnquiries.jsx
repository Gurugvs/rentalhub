import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ManageEnquiries() {
  const [items, setItems] = useState([]);
  useEffect(()=>{api.get('/admin/enquiries').then(({data})=>setItems(data.data));},[]);
  return <div><h1 className='text-2xl font-bold mb-4'>Manage Enquiries</h1><div className='space-y-2'>{items.map((e)=><div className='card p-3' key={e._id}>{e.property?.title} • {e.client?.name} to {e.owner?.name} • {e.status}</div>)}{items.length===0&&<p>No enquiries found.</p>}</div></div>;
}
