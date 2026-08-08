import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Mail, Check, X, Clock, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const OwnerInquiriesPage = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const res = await api.get('/inquiries/owner');
      setInquiries(res.data.inquiries || []);
    } catch (err) {
      console.warn('Error fetching owner inquiries:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await api.patch(`/inquiries/${id}/status`, {
        status,
        ownerNotes: status === 'accepted' ? 'Confirmed visit on selected schedule.' : 'Schedule conflict, visit declined.',
      });
      toast.success(res.data.message);
      fetchInquiries();
    } catch (err) {
      toast.error('Failed to update inquiry status');
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    if (filter === 'all') return true;
    return inq.status === filter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Calendar className="w-7 h-7 text-emerald-500" />
            <span>Tenant Inquiries & House Visits</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Accept physical visit appointments or contact tenants directly
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-dark-800 p-1.5 rounded-2xl">
          {['all', 'pending', 'accepted', 'rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                filter === f
                  ? 'bg-white dark:bg-dark-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-32 rounded-3xl bg-slate-200 dark:bg-dark-800 animate-pulse" />
          ))}
        </div>
      ) : filteredInquiries.length > 0 ? (
        <div className="space-y-4">
          {filteredInquiries.map((inq) => {
            const prop = inq.propertyId || {};
            return (
              <div
                key={inq._id}
                className="p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                {/* Left side details */}
                <div className="flex items-start gap-4 flex-1">
                  <img
                    src={prop.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=200&q=80'}
                    alt="prop"
                    className="w-20 h-20 rounded-2xl object-cover shrink-0"
                  />
                  <div className="space-y-1">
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
                        Requested: {new Date(inq.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                      {prop.title || 'Rental Property'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      ₹{prop.rent?.toLocaleString('en-IN')}/mo • {prop.city}
                    </p>

                    <div className="pt-2 text-xs space-y-1">
                      <p className="font-bold text-slate-800 dark:text-slate-200">
                        {inq.clientName} (Tenant)
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 flex items-center gap-3">
                        <span>📞 {inq.clientPhone}</span>
                        <span>✉️ {inq.clientEmail}</span>
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 italic pt-1">
                        "{inq.message}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Scheduled Date & Controls */}
                <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center gap-4 shrink-0">
                  <div className="p-3 bg-slate-50 dark:bg-dark-700/70 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs">
                    <p className="text-slate-400">Proposed Tour Date:</p>
                    <p className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      {new Date(inq.visitDate).toLocaleDateString('en-IN', {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  {inq.status === 'pending' && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleStatusUpdate(inq._id, 'accepted')}
                        className="py-2 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition active:scale-95"
                      >
                        <Check className="w-4 h-4" />
                        <span>Accept</span>
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(inq._id, 'rejected')}
                        className="py-2 px-4 rounded-xl border border-rose-300 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 font-bold text-xs flex items-center gap-1.5 transition active:scale-95"
                      >
                        <X className="w-4 h-4" />
                        <span>Decline</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
          <Calendar className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No inquiries found matching this filter</h3>
        </div>
      )}
    </div>
  );
};

export default OwnerInquiriesPage;
