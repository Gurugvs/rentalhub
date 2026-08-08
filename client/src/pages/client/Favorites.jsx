import { useEffect, useState } from 'react';
import api from '../../services/api';
import PropertyCard from '../../components/PropertyCard';

export default function Favorites() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/favorites').then(({ data }) => setItems(data.data));
  useEffect(load, []);

  const remove = async (propertyId) => { await api.delete(`/favorites/${propertyId}`); load(); };

  return <div><h1 className='text-2xl font-bold mb-4'>My Favorites</h1>{items.length===0?<p>No favorites yet.</p>:<div className='grid md:grid-cols-3 gap-4'>{items.map((it)=><PropertyCard key={it._id} property={it.property} onFavorite={remove} isFavorite />)}</div>}</div>;
}
