import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/properties/${id}`).then(({ data }) => setProperty(data.data)).catch(() => toast.error('Unable to load property'));
  }, [id]);

  const sendEnquiry = async () => {
    if (user?.role !== 'client') return toast.error('Login as client to send enquiry');
    try {
      await api.post('/enquiries', {
        propertyId: property._id,
        clientName: user.name,
        clientEmail: user.email,
        clientPhone: user.phone || 'N/A',
        message: 'I am interested in this property. Please contact me.',
      });
      toast.success('Enquiry sent');
    } catch {
      toast.error('Failed to send enquiry');
    }
  };

  if (!property) return <p>Loading property details...</p>;

  return (
    <div className='space-y-4'>
      <div className='grid md:grid-cols-2 gap-4'>
        <img src={property.images?.[0]?.url || 'https://placehold.co/800x600'} className='w-full h-80 object-cover rounded-2xl' />
        <div className='card p-5 space-y-3'>
          <h1 className='text-2xl font-bold'>{property.title}</h1>
          <p className='text-blue-600 text-xl font-semibold'>${property.rent}/month</p>
          <p>{property.location}, {property.city}</p>
          <p>{property.description}</p>
          <p>{property.bedrooms} Bed • {property.bathrooms} Bath • {property.area} sqft</p>
          <p>Facilities: {(property.facilities || []).join(', ') || 'N/A'}</p>
          <button className='btn-primary' onClick={sendEnquiry}>Contact Owner</button>
        </div>
      </div>
    </div>
  );
}
