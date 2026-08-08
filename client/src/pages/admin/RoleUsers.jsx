import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function RoleUsers({ endpoint, title }) {
  const [users, setUsers] = useState([]);
  useEffect(() => { api.get(endpoint).then(({ data }) => setUsers(data.data)); }, [endpoint]);
  return <div><h1 className='text-2xl font-bold mb-4'>{title}</h1><div className='space-y-2'>{users.map((u)=><div className='card p-3' key={u._id}>{u.name} • {u.email} • {u.isVerified ? 'Verified' : 'Unverified'}</div>)}{users.length===0&&<p>No data.</p>}</div></div>;
}
