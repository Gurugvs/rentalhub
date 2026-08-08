import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  Users,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  TrendingUp,
  UserCheck,
  Building,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import api from '../../services/api';

// Register Chart.js elements
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOwners: 0,
    totalClients: 0,
    totalProperties: 0,
    availableProperties: 0,
    rentedProperties: 0,
    pendingApprovals: 0,
    totalInquiries: 0,
  });
  const [monthlyAnalytics, setMonthlyAnalytics] = useState([]);
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/dashboard');
      if (res.data.success) {
        setStats(res.data.stats || {});
        setMonthlyAnalytics(res.data.monthlyAnalytics || []);
        setRecentInquiries(res.data.recentInquiries || []);
        setRecentUsers(res.data.recentUsers || []);
      }
    } catch (err) {
      console.warn('Error loading admin stats:', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Line Chart Data: Monthly Inquiries & Listings
  const lineChartData = {
    labels: monthlyAnalytics.map((m) => m.month),
    datasets: [
      {
        label: 'Inquiries & Visit Bookings',
        data: monthlyAnalytics.map((m) => m.inquiries),
        borderColor: '#f43f5e',
        backgroundColor: 'rgba(244, 63, 94, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'New Listed Homes',
        data: monthlyAnalytics.map((m) => m.properties),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // Doughnut Chart Data: Property Status Distribution
  const doughnutChartData = {
    labels: ['Available', 'Rented', 'Pending Approval'],
    datasets: [
      {
        data: [
          stats.availableProperties || 5,
          stats.rentedProperties || 2,
          stats.pendingApprovals || 1,
        ],
        backgroundColor: ['#10b981', '#3b82f6', '#f59e0b'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-9 h-9" />
          </div>
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider mb-1">
              Executive Platform Administration
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Platform Overview & Analytics
            </h1>
            <p className="text-xs sm:text-sm text-purple-200">
              Live metrics on owners, clients, properties, and inquiries.
            </p>
          </div>
        </div>

        {/* Action Shortcuts */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/owners"
            className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
          >
            Manage Owners
          </Link>
          <Link
            to="/admin/clients"
            className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
          >
            Manage Tenants
          </Link>
          <Link
            to="/admin/properties"
            className="px-5 py-2.5 rounded-full bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold shadow-lg transition active:scale-95"
          >
            Review Properties
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
        <div className="p-4 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Owners</p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{stats.totalOwners}</p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Tenants</p>
          <p className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">{stats.totalClients}</p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Properties</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.totalProperties}</p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Available</p>
          <p className="text-2xl font-black text-emerald-500 mt-1">{stats.availableProperties}</p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rented</p>
          <p className="text-2xl font-black text-slate-700 dark:text-slate-300 mt-1">{stats.rentedProperties}</p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pending Review</p>
          <p className="text-2xl font-black text-amber-500 mt-1">{stats.pendingApprovals}</p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center col-span-2 sm:col-span-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Inquiries</p>
          <p className="text-2xl font-black text-brand-500 mt-1">{stats.totalInquiries}</p>
        </div>
      </div>

      {/* Chart.js Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Line Chart: Monthly Trends */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Monthly Inquiries & Listings Growth
              </h3>
              <p className="text-xs text-slate-400">6-month activity trajectory</p>
            </div>
            <TrendingUp className="w-5 h-5 text-brand-500" />
          </div>

          <div className="h-72">
            <Line
              data={lineChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'top' },
                },
              }}
            />
          </div>
        </div>

        {/* Doughnut Chart: Inventory Breakdown */}
        <div className="bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Inventory Distribution
            </h3>
            <p className="text-xs text-slate-400">Available vs Rented status</p>
          </div>

          <div className="h-56 relative flex items-center justify-center">
            <Doughnut
              data={doughnutChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'bottom' },
                },
                cutout: '70%',
              }}
            />
          </div>

          <div className="text-center text-xs text-slate-400">
            Total {stats.totalProperties} properties managed across 5 cities
          </div>
        </div>
      </div>

      {/* Recent Activity Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Inquiries */}
        <div className="bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Recent Tenant Inquiries
            </h3>
            <Link to="/admin/properties" className="text-xs font-bold text-brand-500 hover:underline">
              Inspect All
            </Link>
          </div>

          {recentInquiries.length > 0 ? (
            <div className="space-y-3">
              {recentInquiries.map((inq) => (
                <div
                  key={inq._id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-dark-700/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{inq.clientName}</p>
                    <p className="text-slate-400 truncate max-w-[200px]">{inq.propertyId?.title || 'Property'}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-6 text-center">No recent inquiries logged.</p>
          )}
        </div>

        {/* Recent Registered Users */}
        <div className="bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Recently Joined Users
            </h3>
            <Link to="/admin/owners" className="text-xs font-bold text-brand-500 hover:underline">
              Manage Users
            </Link>
          </div>

          {recentUsers.length > 0 ? (
            <div className="space-y-3">
              {recentUsers.map((u) => (
                <div
                  key={u._id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-dark-700/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                      alt="user"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{u.name}</p>
                      <p className="text-slate-400">{u.email}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                      u.role === 'owner'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                    }`}
                  >
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-6 text-center">No recent users.</p>
          )}
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
