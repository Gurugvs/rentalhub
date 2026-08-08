import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Building,
  User,
  ArrowRight,
  ShieldCheck,
  Phone,
  Mail,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const ClientDashboard = () => {
  const { user } = useAuth();
  const [inquiries, setInquiries] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClientData = async () => {
      try {
        setLoading(true);
        const [inqRes, favRes] = await Promise.all([
          api.get('/inquiries/client'),
          api.get('/favorites'),
        ]);
        setInquiries(inqRes.data.inquiries || []);
        setFavorites(favRes.data.favorites || []);
      } catch (err) {
        console.warn('Error loading client dashboard:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchClientData();
  }, []);

  const pendingVisits = inquiries.filter((i) => i.status === 'pending').length;
  const acceptedVisits = inquiries.filter((i) => i.status === 'accepted').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'}
            alt={user?.name}
            className="w-16 h-16 rounded-full object-cover ring-4 ring-white/20 shrink-0"
          />
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
              Verified Tenant Account
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Hello, {user?.name || 'Valued Tenant'}!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Track your scheduled property visits, inquiries, and saved favorites.
            </p>
          </div>
        </div>

        <Link
          to="/explore"
          className="px-6 py-3 rounded-full bg-white text-slate-900 font-extrabold text-xs shadow-lg hover:bg-slate-100 transition active:scale-95 shrink-0"
        >
          Explore New Homes
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Saved Wishlist</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{favorites.length}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-brand-500 flex items-center justify-center">
            <Heart className="w-6 h-6 fill-brand-500" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Confirmed Visits</p>
            <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{acceptedVisits}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Pending Requests</p>
            <p className="text-3xl font-black text-amber-500 mt-1">{pendingVisits}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Active Visit Requests Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Your Scheduled House Visits</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Direct status updates from property owners</p>
          </div>
          <Link
            to="/client/inquiries"
            className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <p className="text-slate-400 py-8 text-center">Loading visits...</p>
        ) : inquiries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inquiries.slice(0, 4).map((inq) => {
              const prop = inq.propertyId || {};
              const owner = inq.ownerId || {};
              return (
                <div
                  key={inq._id}
                  className="p-5 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={prop.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=200&q=80'}
                      alt="prop"
                      className="w-16 h-16 rounded-2xl object-cover shrink-0"
                    />
                    <div className="overflow-hidden flex-1">
                      <div className="flex items-center justify-between gap-2">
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
                        <span className="text-[11px] text-slate-400 font-medium">
                          {new Date(inq.visitDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-1 truncate">
                        {prop.title || 'Rental Home'}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        ₹{prop.rent?.toLocaleString('en-IN')}/mo • {prop.city}
                      </p>
                    </div>
                  </div>

                  {inq.ownerNotes && (
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
                      <strong>Owner Note:</strong> {inq.ownerNotes}
                    </div>
                  )}

                  {/* Owner Contact info if confirmed */}
                  {inq.status === 'accepted' && (
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-700/60">
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="font-semibold">{owner.phone || '+91 98765 43210'}</span>
                      </div>
                      <Link
                        to={`/properties/${prop._id}`}
                        className="text-brand-500 font-bold hover:underline"
                      >
                        View Property
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <Calendar className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
            <h4 className="font-bold text-slate-800 dark:text-white">No active visit bookings yet</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Explore our verified listings and schedule a physical walkthrough on any date that suits you.
            </p>
            <Link
              to="/explore"
              className="inline-block px-5 py-2.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold"
            >
              Browse Rental Homes
            </Link>
          </div>
        )}
      </div>

    </div>
  );
};

export default ClientDashboard;
