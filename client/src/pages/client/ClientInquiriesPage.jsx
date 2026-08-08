import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone, Mail, Clock, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';
import api from '../../services/api';

const ClientInquiriesPage = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const res = await api.get('/inquiries/client');
      setInquiries(res.data.inquiries || []);
    } catch (err) {
      console.warn('Error fetching client inquiries:', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <Calendar className="w-7 h-7 text-brand-500" />
          <span>My Visit Requests & Inquiries</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Track the status of all physical house visits scheduled with property owners
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 rounded-3xl bg-slate-200 dark:bg-dark-800 animate-pulse" />
          ))}
        </div>
      ) : inquiries.length > 0 ? (
        <div className="space-y-4">
          {inquiries.map((inq) => {
            const prop = inq.propertyId || {};
            const owner = inq.ownerId || {};
            return (
              <div
                key={inq._id}
                className="p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                {/* Left Property Info */}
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
                        {inq.status === 'accepted' ? '✓ Visit Confirmed' : inq.status}
                      </span>
                      <span className="text-xs text-slate-400">
                        Requested on {new Date(inq.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                      {prop.title || 'Rental Home'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      ₹{prop.rent?.toLocaleString('en-IN')}/mo • {prop.city} • {prop.bhk}
                    </p>

                    <p className="text-xs text-slate-600 dark:text-slate-300 italic pt-1">
                      "{inq.message}"
                    </p>
                  </div>
                </div>

                {/* Middle / Right: Visit Scheduled Date & Owner Response */}
                <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center gap-4 shrink-0">
                  <div className="p-3 bg-slate-50 dark:bg-dark-700/70 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                    <p className="text-slate-400 font-medium">Scheduled Visit Date:</p>
                    <p className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5 text-sm">
                      <Calendar className="w-4 h-4 text-brand-500" />
                      {new Date(inq.visitDate).toLocaleDateString('en-IN', {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {inq.status === 'accepted' && (
                      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <Phone className="w-3.5 h-3.5" />
                        <span>Owner Phone: {owner.phone || '+91 98111 22334'}</span>
                      </div>
                    )}

                    <Link
                      to={`/properties/${prop._id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400"
                    >
                      <span>Property Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
          <Calendar className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No inquiries sent yet</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            When you find a house you like, click "Book a House Visit" to schedule a physical tour.
          </p>
        </div>
      )}
    </div>
  );
};

export default ClientInquiriesPage;
