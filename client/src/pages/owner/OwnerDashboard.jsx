import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  Clock,
  Calendar,
  PlusCircle,
  TrendingUp,
  User,
  Phone,
  ArrowRight,
  ShieldCheck,
  Home,
  Check,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [metrics, setMetrics] = useState({
    totalProperties: 0,
    availableProperties: 0,
    rentedProperties: 0,
    pendingApprovals: 0,
    totalInquiries: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [myProperties, setMyProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOwnerData();
  }, []);

  const fetchOwnerData = async () => {
    try {
      setLoading(true);
      const [propRes, inqRes] = await Promise.all([
        api.get('/properties/owner/my-properties'),
        api.get('/inquiries/owner'),
      ]);

      const props = propRes.data.properties || [];
      const inqs = inqRes.data.inquiries || [];

      setMyProperties(props);
      setRecentInquiries(inqs);
      setMetrics({
        totalProperties: props.length,
        availableProperties: props.filter((p) => p.status === 'available').length,
        rentedProperties: props.filter((p) => p.status === 'rented').length,
        pendingApprovals: props.filter((p) => p.approvalStatus === 'pending').length,
        totalInquiries: inqs.length,
      });
    } catch (err) {
      console.warn('Error loading owner data:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateInquiry = async (inquiryId, status) => {
    try {
      const res = await api.patch(`/inquiries/${inquiryId}/status`, {
        status,
        ownerNotes: status === 'accepted' ? 'Confirmed by host. Looking forward to meeting you.' : 'Owner unavailable on this date.',
      });
      toast.success(res.data.message);
      fetchOwnerData();
    } catch (err) {
      toast.error('Failed to update inquiry status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
            alt={user?.name}
            className="w-16 h-16 rounded-full object-cover ring-4 ring-emerald-500/30 shrink-0"
          />
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
              Verified Host & Property Owner
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {user?.name}!
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200">
              Manage your residential properties, tenant inquiries, and scheduled tours.
            </p>
          </div>
        </div>

        <Link
          to="/owner/add-property"
          className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg flex items-center gap-2 transition active:scale-95 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Property</span>
        </Link>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        <div className="p-5 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Listed</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            {metrics.totalProperties}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Available</p>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {metrics.availableProperties}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Rented Out</p>
          <p className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400 mt-1">
            {metrics.rentedProperties}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">In Review</p>
          <p className="text-2xl sm:text-3xl font-black text-amber-500 mt-1">
            {metrics.pendingApprovals}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm col-span-2 sm:col-span-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Inquiries</p>
          <p className="text-2xl sm:text-3xl font-black text-brand-500 mt-1">
            {metrics.totalInquiries}
          </p>
        </div>
      </div>

      {/* Recent Inquiries Panel */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Client Visit Requests</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Accept or reschedule physical house tours</p>
          </div>
          <Link
            to="/owner/inquiries"
            className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <p className="text-slate-400 py-8 text-center">Loading inquiries...</p>
        ) : recentInquiries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentInquiries.slice(0, 4).map((inq) => {
              const prop = inq.propertyId || {};
              return (
                <div
                  key={inq._id}
                  className="p-5 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                            inq.status === 'accepted'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300'
                              : inq.status === 'pending'
                              ? 'bg-amber-50 text-amber-700 border border-amber-300 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-rose-50 text-rose-700 border border-rose-300 dark:bg-rose-950 dark:text-rose-300'
                          }`}
                        >
                          {inq.status}
                        </span>
                        <span className="text-xs text-slate-400">
                          Visit on {new Date(inq.visitDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white pt-1">{prop.title}</h3>
                    </div>

                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      ₹{prop.rent?.toLocaleString('en-IN')}/mo
                    </span>
                  </div>

                  {/* Tenant Details Box */}
                  <div className="p-3 bg-slate-50 dark:bg-dark-700/60 rounded-2xl text-xs space-y-1">
                    <p className="font-bold text-slate-900 dark:text-white">{inq.clientName}</p>
                    <p className="text-slate-500 dark:text-slate-400 flex items-center gap-3">
                      <span>📞 {inq.clientPhone}</span>
                      <span>✉️ {inq.clientEmail}</span>
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 italic pt-1">"{inq.message}"</p>
                  </div>

                  {/* Actions */}
                  {inq.status === 'pending' && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleUpdateInquiry(inq._id, 'accepted')}
                        className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition"
                      >
                        <Check className="w-4 h-4" />
                        <span>Accept Visit</span>
                      </button>
                      <button
                        onClick={() => handleUpdateInquiry(inq._id, 'rejected')}
                        className="py-2 px-3 rounded-xl border border-rose-300 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                      >
                        <X className="w-4 h-4" />
                        <span>Decline</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-800 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No client inquiries received yet</p>
            <p className="text-xs text-slate-400">Ensure your properties are priced right and have clear high-res photos.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default OwnerDashboard;
