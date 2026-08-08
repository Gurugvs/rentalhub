import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  MapPin,
  Building2,
  Check,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import PropertyCard from '../../components/property/PropertyCard';
import api from '../../services/api';

const propertyTypes = ['All', 'Apartment', 'Villa', 'Studio', 'Penthouse', 'Duplex'];
const bhkOptions = ['All', '1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'];
const furnishedOptions = ['All', 'Fully-Furnished', 'Semi-Furnished', 'Unfurnished'];
const popularCities = [
  'All',
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Vellore',
  'Erode',
  'Hosur',
  'Thanjavur',
  'Ooty',
];
const availableAmenities = [
  'Wi-Fi',
  'AC',
  'Lift',
  'CCTV',
  'Swimming Pool',
  'Gym',
  'Garden',
  'Power Backup',
  'Water Supply',
  'Security',
  'Pet Friendly',
  'Club House',
];

const ExplorePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [city, setCity] = useState(searchParams.get('city') || 'All');
  const [propertyType, setPropertyType] = useState(searchParams.get('propertyType') || 'All');
  const [bhk, setBhk] = useState(searchParams.get('bhk') || 'All');
  const [furnishedStatus, setFurnishedStatus] = useState(searchParams.get('furnishedStatus') || 'All');
  const [maxRent, setMaxRent] = useState(searchParams.get('maxRent') || '150000');
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    // Read from searchParams
    const querySearch = searchParams.get('search') || '';
    const queryCity = searchParams.get('city') || 'All';
    const queryType = searchParams.get('propertyType') || 'All';

    setSearchTerm(querySearch);
    if (queryCity) setCity(queryCity);
    if (queryType) setPropertyType(queryType);

    fetchProperties();
  }, [searchParams]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (searchTerm.trim()) params.append('search', searchTerm.trim());
      if (city && city !== 'All') params.append('city', city);
      if (propertyType && propertyType !== 'All') params.append('propertyType', propertyType);
      if (bhk && bhk !== 'All') params.append('bhk', bhk);
      if (furnishedStatus && furnishedStatus !== 'All') params.append('furnishedStatus', furnishedStatus);
      if (maxRent) params.append('maxRent', maxRent);
      if (selectedAmenities.length > 0) params.append('amenities', selectedAmenities.join(','));
      if (sort) params.append('sort', sort);

      const res = await api.get(`/properties?${params.toString()}`);
      setProperties(res.data.properties || []);
      setTotalCount(res.data.total || 0);
    } catch (err) {
      console.warn('Error fetching properties:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = (e) => {
    if (e) e.preventDefault();
    fetchProperties();
    setMobileFilterOpen(false);
  };

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setCity('All');
    setPropertyType('All');
    setBhk('All');
    setFurnishedStatus('All');
    setMaxRent('150000');
    setSelectedAmenities([]);
    setSort('newest');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-dark-800 p-4 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search Chennai, OMR, Coimbatore, Madurai, locality, BHK..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApplyFilters(e)}
            className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
          />
        </div>

        {/* Quick City Dropdown */}
        <div className="w-full sm:w-48">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl py-3 px-4 text-sm font-semibold focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white cursor-pointer"
          >
            {popularCities.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Cities' : c}
              </option>
            ))}
          </select>
        </div>

        {/* Sort selector */}
        <div className="w-full sm:w-52">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl py-3 px-4 text-sm font-semibold focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white cursor-pointer"
          >
            <option value="newest">Sort: Recently Added</option>
            <option value="price-low">Rent: Low to High</option>
            <option value="price-high">Rent: High to Low</option>
            <option value="popular">Most Popular (Views)</option>
          </select>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleApplyFilters}
            className="px-6 py-3 rounded-2xl font-bold text-sm bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/25 transition active:scale-95 flex-1 sm:flex-initial"
          >
            Apply
          </button>
          <button
            onClick={handleResetFilters}
            className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-dark-700 text-slate-500 transition"
            title="Reset Filters"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Filter Sidebar (Desktop) */}
        <div className="hidden lg:block space-y-6 bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm self-start sticky top-28">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-brand-500" />
              <span>Filters</span>
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-brand-500 hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Property Type */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Property Type
            </label>
            <div className="flex flex-wrap gap-1.5">
              {propertyTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => setPropertyType(t)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    propertyType === t
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow'
                      : 'bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* BHK Configuration */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              BHK Setup
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {bhkOptions.map((b) => (
                <button
                  key={b}
                  onClick={() => setBhk(b)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold text-center transition ${
                    bhk === b
                      ? 'bg-brand-500 text-white shadow'
                      : 'bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Max Monthly Rent Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Max Rent / Month
              </label>
              <span className="text-sm font-extrabold text-brand-600 dark:text-brand-400">
                ₹{Number(maxRent).toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="10000"
              max="200000"
              step="5000"
              value={maxRent}
              onChange={(e) => setMaxRent(e.target.value)}
              className="w-full accent-brand-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>₹10,000</span>
              <span>₹2,00,000+</span>
            </div>
          </div>

          {/* Furnishing Status */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Furnishing
            </label>
            <div className="flex flex-col gap-1.5">
              {furnishedOptions.map((f) => (
                <button
                  key={f}
                  onClick={() => setFurnishedStatus(f)}
                  className={`text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition ${
                    furnishedStatus === f
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-bold'
                      : 'hover:bg-slate-50 dark:hover:bg-dark-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span>{f}</span>
                  {furnishedStatus === f && <Check className="w-4 h-4 text-brand-500" />}
                </button>
              ))}
            </div>
          </div>

          {/* Amenities Checklist */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Amenities
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
              {availableAmenities.map((amenity) => {
                const checked = selectedAmenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                      checked
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                        : 'bg-white dark:bg-dark-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {checked && '✓ '}
                    {amenity}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleApplyFilters}
            className="w-full py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-md transition"
          >
            Apply Filters
          </button>
        </div>

        {/* Right Properties Grid */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Header count */}
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              Showing <strong className="text-slate-900 dark:text-white">{properties.length}</strong> of {totalCount} verified homes
            </p>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="rounded-3xl bg-slate-200 dark:bg-dark-800 aspect-[4/3] animate-pulse" />
              ))}
            </div>
          ) : properties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
              <Building2 className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">No properties matched your criteria</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Try widening your price range, choosing a different city, or clearing some amenity filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-full bg-brand-500 text-white text-xs font-bold shadow-md hover:bg-brand-600"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
