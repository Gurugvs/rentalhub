import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Video,
  Play,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const PropertyCard = ({
  property,
  isFavorited = false,
  onFavoriteToggle,
  showStatusBadge = true,
}) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [favorited, setFavorited] = useState(isFavorited);
  const [favLoading, setFavLoading] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const images =
    property.images && property.images.length > 0
      ? property.images
      : ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'];

  const handlePrevImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.info('Please log in as a client to save properties to your wishlist.');
      navigate('/login');
      return;
    }

    try {
      setFavLoading(true);
      const res = await api.post(`/favorites/${property._id}`);
      setFavorited(res.data.isFavorited);
      toast.success(res.data.message);
      if (onFavoriteToggle) onFavoriteToggle(property._id, res.data.isFavorited);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update wishlist');
    } finally {
      setFavLoading(false);
    }
  };

  const handleOpenVideo = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setVideoModalOpen(true);
  };

  return (
    <>
      <div className="group relative flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-airbnb-hover transition-all duration-300">
        
        {/* Image Carousel Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-dark-700">
          <Link to={`/properties/${property._id}`} className="block w-full h-full">
            <img
              src={images[currentImgIndex]}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          {/* Status / Feature / Video Badges */}
          <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
            {property.featured && (
              <span className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                <Sparkles className="w-3 h-3" /> Featured
              </span>
            )}

            {property.video && (
              <button
                type="button"
                onClick={handleOpenVideo}
                className="inline-flex items-center gap-1.5 bg-slate-950/80 hover:bg-slate-900 text-rose-300 hover:text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md border border-white/20 backdrop-blur-md transition active:scale-95 cursor-pointer"
                title="Watch Video Tour"
              >
                <Play className="w-2.5 h-2.5 fill-current text-rose-400" />
                <span>Video Tour</span>
              </button>
            )}

            {showStatusBadge && (
              <span
                className={`inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md ${
                  property.status === 'available'
                    ? 'bg-emerald-500 text-white'
                    : property.status === 'reserved'
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-700 text-white'
                }`}
              >
                {property.status}
              </span>
            )}
          </div>

        {/* Favorite Heart Button */}
        <button
          onClick={handleToggleFavorite}
          disabled={favLoading}
          aria-label="Save to Wishlist"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 hover:scale-110 active:scale-90 transition-all"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              favorited ? 'fill-brand-500 text-brand-500' : 'text-white stroke-[2.2]'
            }`}
          />
        </button>

        {/* Carousel Navigation Arrows */}
        {images.length > 1 && (
          <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
            <button
              onClick={handlePrevImg}
              aria-label="Previous image"
              className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 dark:bg-dark-900/90 text-slate-800 dark:text-white shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImg}
              aria-label="Next image"
              className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 dark:bg-dark-900/90 text-slate-800 dark:text-white shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Carousel Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5 z-10 pointer-events-none">
            {images.slice(0, 5).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentImgIndex
                    ? 'w-5 bg-white shadow'
                    : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
            <span className="bg-brand-50 dark:bg-brand-950/80 px-2.5 py-0.5 rounded-md">
              {property.bhk}
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-600 dark:text-slate-400">
              {property.propertyType}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            <span className="font-medium truncate max-w-[120px]">{property.city}</span>
          </div>
        </div>

        {/* Title */}
        <Link
          to={`/properties/${property._id}`}
          className="font-bold text-slate-900 dark:text-white text-base leading-snug line-clamp-1 hover:text-brand-500 transition mb-2"
        >
          {property.title}
        </Link>

        {/* Specs Pill Summary */}
        <div className="grid grid-cols-3 gap-2 py-2.5 my-2 border-y border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-slate-400" />
            <span>{property.bedrooms || 2} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5 text-slate-400" />
            <span>{property.bathrooms || 2} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
            <span>{property.areaSqFt} sq.ft</span>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-auto pt-2 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                ₹{property.rent?.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                / month
              </span>
            </div>
            {property.deposit > 0 && (
              <span className="text-[11px] text-slate-400">
                Deposit: ₹{property.deposit?.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <Link
            to={`/properties/${property._id}`}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-brand-500 text-white dark:bg-dark-700 dark:hover:bg-brand-500 transition shadow-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>

      {/* Quick Video Walkthrough Lightbox Modal */}
      {videoModalOpen && property.video && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 text-white">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-sm sm:text-base line-clamp-1">{property.title} - Video Tour</h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="aspect-video w-full bg-black">
              <video
                src={property.video}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-6 py-3.5 bg-slate-950/80 text-xs text-slate-400">
              <span>{property.city}, {property.state} • ₹{property.rent?.toLocaleString('en-IN')}/mo</span>
              <Link
                to={`/properties/${property._id}`}
                className="font-bold text-brand-400 hover:underline"
              >
                Full Property Details →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyCard;
