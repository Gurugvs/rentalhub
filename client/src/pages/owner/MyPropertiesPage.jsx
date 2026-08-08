import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  AlertTriangle,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const MyPropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await api.get('/properties/owner/my-properties');
      setProperties(res.data.properties || []);
    } catch (err) {
      console.warn('Error loading owner properties:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (propId, newStatus) => {
    try {
      const res = await api.patch(`/properties/${propId}/status`, { status: newStatus });
      toast.success(res.data.message);
      setProperties((prev) =>
        prev.map((p) => (p._id === propId ? { ...p, status: newStatus } : p))
      );
    } catch (err) {
      toast.error('Failed to update property status');
    }
  };

  const handleDeleteProperty = async (propId, title) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${title}"?`)) return;

    try {
      await api.delete(`/properties/${propId}`);
      toast.success('Property removed successfully.');
      setProperties((prev) => prev.filter((p) => p._id !== propId));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete property.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Building2 className="w-7 h-7 text-emerald-500" />
            <span>My Property Portfolio</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage your listings, update availability status, or add new real estate
          </p>
        </div>

        <Link
          to="/owner/add-property"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg transition active:scale-95 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Listing</span>
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-32 rounded-3xl bg-slate-200 dark:bg-dark-800 animate-pulse" />
          ))}
        </div>
      ) : properties.length > 0 ? (
        <div className="space-y-4">
          {properties.map((prop) => (
            <div
              key={prop._id}
              className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              {/* Image & Title */}
              <div className="flex items-start gap-4 flex-1">
                <img
                  src={prop.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=300&q=80'}
                  alt={prop.title}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0"
                />

                <div className="space-y-1 overflow-hidden">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 dark:bg-dark-700 text-slate-800 dark:text-slate-200">
                      {prop.bhk} • {prop.propertyType}
                    </span>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        prop.approvalStatus === 'approved'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : prop.approvalStatus === 'pending'
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {prop.approvalStatus}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white truncate">
                    {prop.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                    <span>{prop.address}, {prop.city}</span>
                  </p>

                  <p className="text-sm font-black text-slate-900 dark:text-white pt-1">
                    ₹{prop.rent?.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-slate-400">/ month</span>
                  </p>
                </div>
              </div>

              {/* Status Select & Action buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
                {/* Status Toggler */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Occupancy Status
                  </label>
                  <select
                    value={prop.status}
                    onChange={(e) => handleStatusChange(prop._id, e.target.value)}
                    className="bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-xl py-2 px-3 text-xs font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:text-white cursor-pointer"
                  >
                    <option value="available">🟢 Available</option>
                    <option value="reserved">🟡 Reserved</option>
                    <option value="rented">🔴 Rented Out</option>
                  </select>
                </div>

                {/* Edit & Delete & View */}
                <div className="flex items-center gap-2 pt-2 sm:pt-4">
                  <Link
                    to={`/properties/${prop._id}`}
                    target="_blank"
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-dark-700 text-slate-600 dark:text-slate-300"
                    title="View live listing"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>

                  <Link
                    to={`/owner/edit-property/${prop._id}`}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-dark-700 dark:hover:bg-dark-600 text-slate-800 dark:text-white"
                    title="Edit property"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => handleDeleteProperty(prop._id, prop.title)}
                    className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400"
                    title="Delete property"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
          <Building2 className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">You haven't listed any properties yet</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Add your apartments, independent houses, or villas with high-resolution photos and start receiving inquiries.
          </p>
          <Link
            to="/owner/add-property"
            className="inline-block px-6 py-2.5 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-md hover:bg-emerald-600"
          >
            Create First Listing
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyPropertiesPage;
