import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Building,
  Home as HomeIcon,
  Sparkles,
  Compass,
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
  Video,
  Key,
  Users,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import PropertyCard from '../../components/property/PropertyCard';
import api from '../../services/api';

const categories = [
  { label: 'All Homes', icon: Compass, type: 'All' },
  { label: 'Apartments', icon: Building, type: 'Apartment' },
  { label: 'Villas', icon: HomeIcon, type: 'Villa' },
  { label: 'Studios', icon: Key, type: 'Studio' },
  { label: 'Penthouses', icon: Sparkles, type: 'Penthouse' },
  { label: 'Duplexes', icon: Building, type: 'Duplex' },
];

const popularCities = [
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Vellore',
  'Hosur',
  'Ooty',
];

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [latestProperties, setLatestProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomes = async () => {
      try {
        setLoading(true);
        const [featRes, lateRes] = await Promise.all([
          api.get('/properties/featured'),
          api.get('/properties/latest'),
        ]);
        setFeaturedProperties(featRes.data.properties || []);
        setLatestProperties(lateRes.data.properties || []);
      } catch (err) {
        console.warn('Backend loading or mock active:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchHomes();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (selectedCity) params.append('city', selectedCity);
    if (selectedCategory !== 'All') params.append('propertyType', selectedCategory);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section with Airbnb-Style Floating Search Engine */}
      <section className="relative pt-6 sm:pt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden bg-slate-900 text-white min-h-[460px] sm:min-h-[520px] flex flex-col justify-center items-center px-6 py-16 text-center shadow-2xl">
          
          {/* Hero Background Image with Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
              alt="Luxury rental homes in Tamil Nadu"
              className="w-full h-full object-cover object-center opacity-35 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-rose-300 text-xs font-bold tracking-wide animate-fade-in">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tamil Nadu's #1 Verified Rental Home Platform</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Find Your Dream <br />
              <span className="bg-gradient-to-r from-rose-400 via-brand-400 to-amber-300 bg-clip-text text-transparent">
                Rental Home in Tamil Nadu
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto font-medium">
              Discover verified apartments, independent houses, and villas across Chennai, Coimbatore, Madurai, Trichy, Salem & Ooty with direct owner connect.
            </p>

            {/* Floating Multi-Field Search Bar */}
            <form
              onSubmit={handleSearch}
              className="bg-white dark:bg-dark-800 text-slate-900 dark:text-white p-2.5 sm:p-3 rounded-2xl sm:rounded-full shadow-2xl border border-slate-200 dark:border-slate-700 max-w-2xl w-full mx-auto flex flex-col sm:flex-row items-center gap-2 sm:gap-3"
            >
              <div className="flex-1 w-full pl-3 text-left">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Where in Tamil Nadu
                </label>
                <input
                  type="text"
                  placeholder="Chennai, OMR, Anna Nagar, RS Puram, KK Nagar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent border-none text-xs sm:text-sm font-semibold focus:outline-none text-slate-900 dark:text-white placeholder-slate-400"
                />
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-700" />

              <div className="w-full sm:w-48 text-left pl-3 sm:pl-0">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  City
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-transparent border-none text-xs sm:text-sm font-semibold focus:outline-none text-slate-900 dark:text-white cursor-pointer"
                >
                  <option value="">All TN Cities</option>
                  {popularCities.map((c) => (
                    <option key={c} value={c} className="text-slate-900">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 rounded-xl sm:rounded-full bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 transition active:scale-95 shrink-0"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
                <span>Search</span>
              </button>
            </form>

            {/* Quick City Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
              <span className="text-slate-400 font-medium">Popular Cities:</span>
              {popularCities.slice(0, 6).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setSelectedCity(city);
                    navigate(`/explore?city=${city}`);
                  }}
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition text-xs font-semibold backdrop-blur-sm"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills Bar (Airbnb Inspired) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-2 no-scrollbar border-b border-slate-200 dark:border-slate-800">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.type;
            return (
              <button
                key={cat.type}
                onClick={() => {
                  setSelectedCategory(cat.type);
                  navigate(cat.type === 'All' ? '/explore' : `/explore?propertyType=${cat.type}`);
                }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shrink-0 transition-all duration-200 ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md'
                    : 'bg-white dark:bg-dark-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Properties Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Homes in Tamil Nadu
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Handpicked luxury apartments, penthouses, and independent houses across Tamil Nadu
            </p>
          </div>
          <Link
            to="/explore"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-3xl bg-slate-200 dark:bg-dark-800 aspect-[4/3] animate-pulse" />
            ))}
          </div>
        ) : featuredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((prop) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-center py-12">No featured properties available at this moment.</p>
        )}
      </section>

      {/* Why Choose Us & Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              The RentalHub Difference
            </h3>
            <p className="text-sm text-slate-300">
              Designed for modern living in Tamil Nadu with total transparency, verified homeowners, and zero middlemen.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base">100% Verified Owners</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                All property owners undergo mobile & email OTP verification before listing.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base">Instant Visit Booking</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Pick your preferred date and book an in-person physical tour directly with the owner.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <Video className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base">Video & 360° Tours</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Walk through Chennai flats, Coimbatore villas, and hill cottages virtually before stepping out.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base">Zero Brokerage</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Save on hefty real estate brokerage fees by dealing directly with homeowners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Properties Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Recently Added in Tamil Nadu
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Fresh listings added this week across Tamil Nadu's prime IT corridors and residential hubs
            </p>
          </div>
          <Link
            to="/explore?sort=newest"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400"
          >
            <span>Explore All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-3xl bg-slate-200 dark:bg-dark-800 aspect-[4/3] animate-pulse" />
            ))}
          </div>
        ) : latestProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestProperties.map((prop) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-center py-12">No recent properties found.</p>
        )}
      </section>

      {/* Call To Action for Owners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-brand-600 to-rose-500 p-8 sm:p-14 text-white overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl text-center md:text-left z-10">
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Are you a Property Owner in Tamil Nadu?
            </h3>
            <p className="text-rose-100 text-sm sm:text-base font-medium">
              List your residential apartments, villas, and houses in Chennai, Coimbatore, Madurai, or anywhere in Tamil Nadu. Reach thousands of verified tenants and manage inquiries in real-time.
            </p>
            <div className="pt-2">
              <Link
                to="/register?role=owner"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-extrabold bg-white text-slate-900 hover:bg-slate-100 shadow-xl transition active:scale-95"
              >
                <span>List Your Property Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 w-full md:w-80 h-56 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
              alt="Tamil Nadu homeowner preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
