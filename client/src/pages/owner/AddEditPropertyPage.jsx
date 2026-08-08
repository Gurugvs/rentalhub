import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Building2,
  Image,
  DollarSign,
  MapPin,
  CheckCircle2,
  Upload,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const propertyTypes = ['Apartment', 'Independent House', 'Villa', 'Studio', 'Penthouse', 'Duplex'];
const bhkOptions = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'];
const furnishedOptions = ['Fully-Furnished', 'Semi-Furnished', 'Unfurnished'];
const parkingOptions = ['Bike Only', 'Car Only', 'Bike & Car', 'None', 'Covered Reserved'];

const allAmenities = [
  'Wi-Fi',
  'AC',
  'Lift',
  'CCTV',
  'Garden',
  'Gym',
  'Water Supply',
  'Power Backup',
  'Swimming Pool',
  'Security',
  'Parking',
  'Balcony',
  'Pet Friendly',
  'Club House',
];

const defaultImages = [
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
];

const AddEditPropertyPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    propertyType: 'Apartment',
    bhk: '2 BHK',
    furnishedStatus: 'Semi-Furnished',
    bedrooms: 2,
    bathrooms: 2,
    kitchen: 1,
    hall: 1,
    parking: 'Bike & Car',
    areaSqFt: 1250,
    roomSizeSqFt: '',
    rent: 35000,
    deposit: 100000,
    maintenance: 2500,
    amenities: ['Wi-Fi', 'Water Supply', 'Power Backup', 'Lift'],
    address: '',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600096',
    mapLocation: { lat: 12.9716, lng: 80.2458, addressString: '' },
    images: defaultImages,
    imageUrlInput: '',
    video: '',
    floorPlan: '',
    virtualTour: '',
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchProperty = async () => {
        try {
          const res = await api.get(`/properties/${id}`);
          const p = res.data.property;
          setFormData({
            ...p,
            imageUrlInput: '',
          });
        } catch (err) {
          toast.error('Failed to load property details');
          navigate('/owner/properties');
        }
      };
      fetchProperty();
    }
  }, [id, isEdit, navigate, toast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleAmenity = (amenity) => {
    setFormData((prev) => {
      const current = prev.amenities || [];
      const updated = current.includes(amenity)
        ? current.filter((a) => a !== amenity)
        : [...current, amenity];
      return { ...prev, amenities: updated };
    });
  };

  const handleAddImageUrl = () => {
    if (formData.imageUrlInput?.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, prev.imageUrlInput.trim()],
        imageUrlInput: '',
      }));
    }
  };

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.address || !formData.city || !formData.rent) {
      toast.error('Please fill in title, address, city, and rent details.');
      return;
    }

    try {
      setLoading(true);
      if (isEdit) {
        await api.put(`/properties/${id}`, formData);
        toast.success('Property updated successfully!');
      } else {
        await api.post('/properties', formData);
        toast.success('Property listed successfully!');
      }
      navigate('/owner/properties');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save property listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white dark:bg-dark-800 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-airbnb space-y-8">
        
        {/* Header */}
        <div className="border-b border-slate-100 dark:border-slate-700/60 pb-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Building2 className="w-8 h-8 text-emerald-500" />
            <span>{isEdit ? 'Edit Property Listing' : 'List a New Rental Property'}</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Provide accurate specifications, pricing, and high-res photos to attract verified tenants.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1: Basic Info */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b pb-2">
              1. Basic Information
            </h3>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Property Title *
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Spacious 3 BHK Sea-Facing Penthouse in Worli"
                className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Property Type *
                </label>
                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                >
                  {propertyTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  BHK Setup *
                </label>
                <select
                  name="bhk"
                  value={formData.bhk}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                >
                  {bhkOptions.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Furnished Status
                </label>
                <select
                  name="furnishedStatus"
                  value={formData.furnishedStatus}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                >
                  {furnishedOptions.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Detailed Property Description *
              </label>
              <textarea
                name="description"
                rows={4}
                required
                value={formData.description}
                onChange={handleChange}
                placeholder="Highlight room layout, acoustic windows, nearby schools, metro stations, ventilation, etc."
                className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
              />
            </div>
          </div>

          {/* Section 2: Location & Address */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b pb-2">
              2. Address & Location
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Street Address / Society Name *
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="e.g. Flat 402, Coral Heights, Rajiv Gandhi Salai (OMR), Sholinganallur"
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Chennai, Coimbatore, Madurai"
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  State / Pincode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Tamil Nadu"
                    className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                  />
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="600096"
                    className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Pricing & Specs */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b pb-2">
              3. Pricing & Room Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Monthly Rent (₹) *
                </label>
                <input
                  type="number"
                  name="rent"
                  required
                  min={1000}
                  value={formData.rent}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Security Deposit (₹)
                </label>
                <input
                  type="number"
                  name="deposit"
                  value={formData.deposit}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Monthly Maintenance (₹)
                </label>
                <input
                  type="number"
                  name="maintenance"
                  value={formData.maintenance}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Bedrooms</label>
                <input
                  type="number"
                  name="bedrooms"
                  min={1}
                  value={formData.bedrooms}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-2.5 text-sm dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Bathrooms</label>
                <input
                  type="number"
                  name="bathrooms"
                  min={1}
                  value={formData.bathrooms}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-2.5 text-sm dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Total Area (sq.ft)</label>
                <input
                  type="number"
                  name="areaSqFt"
                  min={100}
                  value={formData.areaSqFt}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-2.5 text-sm dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Room Size (sq.ft)</label>
                <input
                  type="number"
                  name="roomSizeSqFt"
                  min={50}
                  placeholder="e.g. 180"
                  value={formData.roomSizeSqFt || ''}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-2.5 text-sm dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Parking</label>
                <select
                  name="parking"
                  value={formData.parking}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-2.5 text-xs font-semibold dark:text-white"
                >
                  {parkingOptions.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 4: Amenities Checklist */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b pb-2">
              4. Property Amenities Checklist
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {allAmenities.map((amenity) => {
                const isSelected = formData.amenities?.includes(amenity);
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-dark-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span>{amenity}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 5: Media & Virtual Tours */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b pb-2">
              5. Photos & Media Links
            </h3>

            {/* Photo List */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {formData.images.map((imgUrl, i) => (
                <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden group border border-slate-200 dark:border-slate-700">
                  <img src={imgUrl} alt="preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Add Photo URL */}
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="Paste high-res image URL (Unsplash or Cloudinary)..."
                value={formData.imageUrlInput}
                onChange={(e) => setFormData((prev) => ({ ...prev, imageUrlInput: e.target.value }))}
                className="flex-1 bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-5 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow"
              >
                Add Photo
              </button>
            </div>

            {/* Video & Virtual tour links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Video Tour URL (MP4 / WebM / Cloudinary)
                </label>
                <input
                  type="url"
                  name="video"
                  value={formData.video}
                  onChange={handleChange}
                  placeholder="https://assets.mixkit.co/videos/preview/..."
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-2.5 text-xs dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Matterport / 360° Virtual Tour Link
                </label>
                <input
                  type="url"
                  name="virtualTour"
                  value={formData.virtualTour}
                  onChange={handleChange}
                  placeholder="https://my.matterport.com/show/?m=..."
                  className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-2.5 text-xs dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <button
              type="button"
              onClick={() => navigate('/owner/properties')}
              className="px-6 py-3 rounded-2xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <span>Publishing Property...</span>
              ) : (
                <>
                  <span>{isEdit ? 'Update Property' : 'Publish Property Listing'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditPropertyPage;
