import React, { useState, useEffect } from 'react';
import { Heart, Building2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PropertyCard from '../../components/property/PropertyCard';
import api from '../../services/api';

const ClientFavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const res = await api.get('/favorites');
      setFavorites(res.data.favorites || []);
    } catch (err) {
      console.warn('Error fetching favorites:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = (propId, isFav) => {
    if (!isFav) {
      setFavorites((prev) => prev.filter((p) => p._id !== propId));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Heart className="w-7 h-7 text-brand-500 fill-brand-500" />
            <span>My Saved Wishlist</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {favorites.length} properties saved for future visits and inquiries
          </p>
        </div>

        <Link
          to="/explore"
          className="text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400"
        >
          Explore More Homes
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="rounded-3xl bg-slate-200 dark:bg-dark-800 aspect-[4/3] animate-pulse" />
          ))}
        </div>
      ) : favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((prop) => (
            <PropertyCard
              key={prop._id}
              property={prop}
              isFavorited={true}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
          <Heart className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your wishlist is currently empty</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Click the heart icon on any rental home card while exploring to keep it saved right here.
          </p>
          <Link
            to="/explore"
            className="inline-block px-6 py-2.5 rounded-full bg-brand-500 text-white text-xs font-bold shadow-md hover:bg-brand-600"
          >
            Start Exploring
          </Link>
        </div>
      )}
    </div>
  );
};

export default ClientFavoritesPage;
