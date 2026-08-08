import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const load = () => api.get('/admin/users').then(({ data }) => setUsers(data.data));
  useEffect(load, []);
  const toggle = async (u) => { await api.put(`/admin/users/${u._id}/status`, { isActive: !u.isActive }); load(); };
  return <div><h1 className='text-2xl font-bold mb-4'>Manage Users</h1><div className='space-y-2'>{users.map((u)=><div className='card p-3 flex justify-between' key={u._id}><p>{u.name} ({u.role})</p><button className='btn-outline' onClick={()=>toggle(u)}>{u.isActive?'Deactivate':'Activate'}</button></div>)}</div></div>;
}
