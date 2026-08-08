import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import PropertyCard from '../../components/PropertyCard';
import { useAuth } from '../../context/AuthContext';

const initialFilters = { search: '', location: '', minRent: '', maxRent: '', propertyType: '', bedrooms: '', bathrooms: '', furnishing: '', availability: '', sort: 'newest' };

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const loadProperties = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/properties', { params: filters });
      setProperties(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load properties');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadFavorites = useCallback(async () => {
    if (user?.role !== 'client') return;
    const { data } = await api.get('/favorites');
    setFavorites(data.data.map((f) => f.property._id));
  }, [user]);

  const toggleFavorite = async (propertyId) => {
    if (user?.role !== 'client') return toast.error('Login as client to use favorites');
    if (favorites.includes(propertyId)) {
      await api.delete(`/favorites/${propertyId}`);
      setFavorites((prev) => prev.filter((id) => id !== propertyId));
    } else {
      await api.post(`/favorites/${propertyId}`);
      setFavorites((prev) => [...prev, propertyId]);
    }
  };

  useEffect(() => { loadProperties(); }, [loadProperties]);
  useEffect(() => { loadFavorites(); }, [loadFavorites]);

  return (
    <div className='space-y-4'>
      <div className='card p-4 grid md:grid-cols-6 gap-2'>
        <input className='border rounded-lg p-2' placeholder='Search' onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <input className='border rounded-lg p-2' placeholder='Location' onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
        <input className='border rounded-lg p-2' placeholder='Min Rent' type='number' onChange={(e) => setFilters({ ...filters, minRent: e.target.value })} />
        <input className='border rounded-lg p-2' placeholder='Max Rent' type='number' onChange={(e) => setFilters({ ...filters, maxRent: e.target.value })} />
        <select className='border rounded-lg p-2' onChange={(e) => setFilters({ ...filters, sort: e.target.value })}><option value='newest'>Newest</option><option value='low_rent'>Lowest rent</option><option value='high_rent'>Highest rent</option></select>
        <button className='btn-primary' onClick={loadProperties}>Apply</button>
      </div>

      {loading ? <p>Loading properties...</p> : properties.length === 0 ? <p className='text-slate-600'>No properties found.</p> : (
        <div className='grid md:grid-cols-3 gap-4'>
          {properties.map((property) => (
            <PropertyCard key={property._id} property={property} onFavorite={toggleFavorite} isFavorite={favorites.includes(property._id)} />
          ))}
        </div>
      )}
    </div>
  );
}
