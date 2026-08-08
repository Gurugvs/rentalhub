import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Share2,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Ruler,
  Utensils,
  Car,
  ShieldCheck,
  CalendarCheck,
  Phone,
  Mail,
  Video,
  Layers,
  Sparkles,
  Compass,
  CheckCircle2,
  Tv,
  Wifi,
  Wind,
  Dumbbell,
  TreePine,
  Waves,
  Cctv,
  Zap,
} from 'lucide-react';
import PropertyGallery from '../../components/property/PropertyGallery';
import InquiryModal from '../../components/property/InquiryModal';
import MapLocation from '../../components/property/MapLocation';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const amenityIcons = {
  'Wi-Fi': Wifi,
  AC: Wind,
  Lift: Layers,
  CCTV: Cctv,
  Gym: Dumbbell,
  Garden: TreePine,
  'Swimming Pool': Waves,
  'Power Backup': Zap,
  'Water Supply': CheckCircle2,
  Security: ShieldCheck,
  Parking: Car,
  'Club House': Sparkles,
};

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/properties/${id}`);
        setProperty(res.data.property);
      } catch (err) {
        toast.error('Property not found or inactive.');
        navigate('/explore');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id, navigate, toast]);

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in as a client to save properties.');
      navigate('/login');
      return;
    }

    try {
      const res = await api.post(`/favorites/${property._id}`);
      setIsFavorited(res.data.isFavorited);
      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating wishlist.');
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Property link copied to clipboard!');
    }
  };

  if (loading || !property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-500 border-t-transparent mx-auto"></div>
        <p className="text-slate-400 mt-4 font-medium">Loading property details...</p>
      </div>
    );
  }

  const owner = property.ownerId || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Quick Actions Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-300 text-xs font-extrabold uppercase tracking-wider">
              {property.bhk} • {property.propertyType}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-dark-700 text-slate-700 dark:text-slate-300 text-xs font-bold">
              {property.furnishedStatus}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {property.title}
          </h1>
          <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-1">
            <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
            <span>{property.address}, {property.city}, {property.state} - {property.pincode}</span>
          </p>
        </div>

        {/* Share & Wishlist Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-dark-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition shadow-sm"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button
            onClick={handleToggleFavorite}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold transition shadow-sm ${
              isFavorited
                ? 'bg-rose-50 border-rose-200 text-brand-600 dark:bg-rose-950/50 dark:border-rose-800'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-dark-800 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-brand-500 text-brand-500' : ''}`} />
            <span>{isFavorited ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* 5-Photo Mosaic Image Gallery */}
      <PropertyGallery
        images={property.images}
        title={property.title}
        video={property.video}
      />

      {/* Main Grid: Details on Left (2/3), Sticky Booking Card on Right (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Quick Specs Bar */}
          <div className={`grid gap-4 p-6 bg-white dark:bg-dark-800 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm text-center ${
            property.roomSizeSqFt ? 'grid-cols-2 sm:grid-cols-5' : 'grid-cols-2 sm:grid-cols-4'
          }`}>
            <div className="p-2 space-y-1">
              <BedDouble className="w-6 h-6 text-brand-500 mx-auto" />
              <p className="text-xs text-slate-400 font-medium">Bedrooms</p>
              <p className="font-extrabold text-base text-slate-900 dark:text-white">{property.bedrooms} Bedrooms</p>
            </div>
            <div className="p-2 space-y-1">
              <Bath className="w-6 h-6 text-blue-500 mx-auto" />
              <p className="text-xs text-slate-400 font-medium">Bathrooms</p>
              <p className="font-extrabold text-base text-slate-900 dark:text-white">{property.bathrooms} Ensuite</p>
            </div>
            <div className="p-2 space-y-1">
              <Maximize2 className="w-6 h-6 text-emerald-500 mx-auto" />
              <p className="text-xs text-slate-400 font-medium">Total Area</p>
              <p className="font-extrabold text-base text-slate-900 dark:text-white">{property.areaSqFt} sq.ft</p>
            </div>
            {property.roomSizeSqFt && (
              <div className="p-2 space-y-1">
                <Ruler className="w-6 h-6 text-amber-500 mx-auto" />
                <p className="text-xs text-slate-400 font-medium">Room Size</p>
                <p className="font-extrabold text-base text-slate-900 dark:text-white">{property.roomSizeSqFt} sq.ft</p>
              </div>
            )}
            <div className="p-2 space-y-1">
              <Car className="w-6 h-6 text-purple-500 mx-auto" />
              <p className="text-xs text-slate-400 font-medium">Parking</p>
              <p className="font-extrabold text-base text-slate-900 dark:text-white">{property.parking || 'Reserved'}</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">About this home</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">What this place offers</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {property.amenities?.map((amenity) => {
                const IconComponent = amenityIcons[amenity] || CheckCircle2;
                return (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm"
                  >
                    <IconComponent className="w-5 h-5 text-brand-500 shrink-0" />
                    <span>{amenity}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Video Tour Player (if provided) */}
          {property.video && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Video className="w-5 h-5 text-brand-500" />
                <span>Property Video Walkthrough</span>
              </h3>
              <div className="aspect-video w-full rounded-3xl overflow-hidden bg-black shadow-xl">
                <video
                  src={property.video}
                  controls
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Floor Plan (if provided) */}
          {property.floorPlan && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-500" />
                <span>Architectural Floor Plan</span>
              </h3>
              <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-96">
                <img
                  src={property.floorPlan}
                  alt="Floor Plan"
                  className="w-full h-full object-contain bg-slate-50 dark:bg-dark-900"
                />
              </div>
            </div>
          )}

          {/* Virtual 360 Tour (if provided) */}
          {property.virtualTour && (
            <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900 to-indigo-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-extrabold text-lg flex items-center gap-2 justify-center sm:justify-start">
                  <Sparkles className="w-5 h-5 text-amber-300" /> 360° Virtual Tour Available
                </h4>
                <p className="text-xs text-purple-200">
                  Walk through every corner in immersive 3D Matterport before visiting.
                </p>
              </div>
              <a
                href={property.virtualTour}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-white text-purple-900 font-extrabold text-xs shadow-lg hover:bg-purple-50 transition active:scale-95 shrink-0"
              >
                Launch 360° Tour
              </a>
            </div>
          )}

          {/* Interactive Map */}
          <MapLocation
            mapLocation={property.mapLocation}
            address={property.address}
            city={property.city}
            state={property.state}
            pincode={property.pincode}
          />
        </div>

        {/* Right Column: Sticky Booking / Owner Card (1 Col) */}
        <div className="space-y-6">
          
          <div className="bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-airbnb sticky top-28 space-y-6">
            
            {/* Pricing Section */}
            <div className="pb-5 border-b border-slate-100 dark:border-slate-700/60">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  ₹{property.rent?.toLocaleString('en-IN')}
                </span>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  / month
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-700/70">
                  <p className="text-slate-400">Security Deposit</p>
                  <p className="font-bold text-slate-800 dark:text-white">₹{property.deposit?.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-700/70">
                  <p className="text-slate-400">Maintenance</p>
                  <p className="font-bold text-slate-800 dark:text-white">₹{property.maintenance?.toLocaleString('en-IN')}/mo</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    toast.info('Please log in as a client to book a visit.');
                    navigate('/login');
                  } else {
                    setInquiryModalOpen(true);
                  }
                }}
                className="w-full py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-sm shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition active:scale-98"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Book a House Visit</span>
              </button>

              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    toast.info('Please log in to contact the property owner.');
                    navigate('/login');
                  } else {
                    setInquiryModalOpen(true);
                  }
                }}
                className="w-full py-3.5 rounded-2xl border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white font-bold text-xs hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition active:scale-98"
              >
                Send Inquiry to Owner
              </button>
            </div>

            {/* Verified Owner Info Box */}
            <div className="pt-5 border-t border-slate-100 dark:border-slate-700/60 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Verified Property Host
              </h4>

              <div className="flex items-center gap-3">
                <img
                  src={owner.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={owner.name || 'Owner'}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-500/40 shrink-0"
                />
                <div className="overflow-hidden">
                  <p className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                    {owner.name || 'Verified Owner'}
                  </p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Mobile & Email Verified
                  </p>
                </div>
              </div>

              {owner.bio && (
                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                  "{owner.bio}"
                </p>
              )}
            </div>

            {/* Safety badge */}
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-900 text-[11px] text-emerald-800 dark:text-emerald-300 leading-snug">
              🔒 Zero Brokerage Guarantee. Deal directly with the verified owner with complete safety.
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry & House Visit Booking Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        property={property}
      />
    </div>
  );
};

export default PropertyDetailsPage;
