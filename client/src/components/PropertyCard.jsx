import { Link } from 'react-router-dom';

export default function PropertyCard({ property, onFavorite, isFavorite }) {
  return (
    <article className='card overflow-hidden'>
      <img
        src={property.images?.[0]?.url || 'https://placehold.co/600x400?text=Property'}
        alt={property.title}
        className='w-full h-48 object-cover'
      />
      <div className='p-4 space-y-2'>
        <div className='flex justify-between'>
          <h3 className='font-semibold'>{property.title}</h3>
          <span className='text-blue-600 font-bold'>${property.rent}/mo</span>
        </div>
        <p className='text-sm text-slate-600'>{property.location}</p>
        <p className='text-sm text-slate-600'>{property.bedrooms} Bed • {property.bathrooms} Bath • {property.propertyType}</p>
        <div className='flex gap-2 items-center'>
          <Link className='btn-primary text-sm' to={`/properties/${property._id}`}>View Details</Link>
          {onFavorite && (
            <button className='btn-outline text-sm' onClick={() => onFavorite(property._id)}>
              {isFavorite ? 'Unfavorite' : 'Favorite'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
