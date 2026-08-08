import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  XCircle,
  Trash2,
  Eye,
  Search,
  Filter,
  MapPin,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const ManagePropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvalFilter, setApprovalFilter] = useState('all');
  const [search, setSearch] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    fetchProperties();
  }, [approvalFilter]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (approvalFilter !== 'all') params.append('approvalStatus', approvalFilter);
      if (search) params.append('search', search);

      const res = await api.get(`/admin/properties?${params.toString()}`);
      setProperties(res.data.properties || []);
    } catch (err) {
      toast.error('Failed to load moderation properties');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateApproval = async (propId, approvalStatus) => {
    let rejectionReason = '';
    if (approvalStatus === 'rejected') {
      rejectionReason = window.prompt('Please provide a reason for rejecting this property listing:') || 'Does not meet guidelines.';
    }

    try {
      const res = await api.patch(`/admin/properties/${propId}/approval`, {
        approvalStatus,
        rejectionReason,
      });
      toast.success(res.data.message);
      fetchProperties();
    } catch (err) {
      toast.error('Failed to update property status');
    }
  };

  const handleDeleteProperty = async (propId, title) => {
    if (!window.confirm(`Permanently delete property "${title}"?`)) return;

    try {
      await api.delete(`/properties/${propId}`);
      toast.success('Property deleted from platform.');
      fetchProperties();
    } catch (err) {
      toast.error('Failed to delete property');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Building2 className="w-7 h-7 text-purple-500" />
            <span>Property Moderation & Approvals</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Review new property submissions, ensure photo accuracy, and manage listings
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-dark-800 p-1.5 rounded-2xl self-start sm:self-auto">
          {['all', 'pending', 'approved', 'rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setApprovalFilter(f)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                approvalFilter === f
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Properties Table */}
      <div className="bg-white dark:bg-dark-800 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-dark-700/60 border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase tracking-wider font-extrabold">
              <tr>
                <th className="py-4 px-6">Property</th>
                <th className="py-4 px-6">Host / Owner</th>
                <th className="py-4 px-6">Pricing</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Approval</th>
                <th className="py-4 px-6 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    Loading property catalogue...
                  </td>
                </tr>
              ) : properties.length > 0 ? (
                properties.map((prop) => {
                  const owner = prop.ownerId || {};
                  return (
                    <tr key={prop._id} className="hover:bg-slate-50/50 dark:hover:bg-dark-700/40 transition">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={prop.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=150&q=80'}
                            alt={prop.title}
                            className="w-12 h-12 rounded-xl object-cover shrink-0"
                          />
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white text-sm truncate max-w-xs">{prop.title}</p>
                            <p className="text-[11px] text-slate-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-brand-500" />
                              <span>{prop.city} • {prop.bhk}</span>
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <p className="font-bold text-slate-800 dark:text-slate-200">{owner.name || 'Owner'}</p>
                        <p className="text-slate-400 text-[11px]">{owner.email}</p>
                      </td>

                      <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                        ₹{prop.rent?.toLocaleString('en-IN')}/mo
                      </td>

                      <td className="py-4 px-6">
                        <span className="capitalize font-bold text-slate-600 dark:text-slate-300">
                          {prop.status}
                        </span>
                      </td>

                      <td className="py-4 px-6">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            prop.approvalStatus === 'approved'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : prop.approvalStatus === 'pending'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          }`}
                        >
                          {prop.approvalStatus}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-right space-x-2">
                        <Link
                          to={`/properties/${prop._id}`}
                          target="_blank"
                          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-dark-700 inline-block text-slate-600 dark:text-slate-300"
                          title="Preview listing"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>

                        {prop.approvalStatus !== 'approved' && (
                          <button
                            onClick={() => handleUpdateApproval(prop._id, 'approved')}
                            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-600 font-bold transition"
                            title="Approve Property"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {prop.approvalStatus !== 'rejected' && (
                          <button
                            onClick={() => handleUpdateApproval(prop._id, 'rejected')}
                            className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-600 font-bold transition"
                            title="Reject Property"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => handleDeleteProperty(prop._id, prop.title)}
                          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                          title="Delete Property"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    No properties in this moderation category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default ManagePropertiesPage;
