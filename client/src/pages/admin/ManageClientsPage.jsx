import React, { useState, useEffect } from 'react';
import { Search, Users, Trash2, Ban, CheckCircle2, Phone, Mail } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const ManageClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/admin/users?role=client&search=${encodeURIComponent(search)}`);
      setClients(res.data.users || []);
    } catch (err) {
      toast.error('Failed to load client records');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSuspend = async (clientId) => {
    try {
      const res = await api.patch(`/admin/users/${clientId}/suspend`);
      toast.success(res.data.message);
      fetchClients();
    } catch (err) {
      toast.error('Failed to toggle suspension');
    }
  };

  const handleDeleteClient = async (clientId, name) => {
    if (!window.confirm(`Permanently delete client account "${name}"?`)) return;

    try {
      const res = await api.delete(`/admin/users/${clientId}`);
      toast.success(res.data.message);
      fetchClients();
    } catch (err) {
      toast.error('Failed to delete client account');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Users className="w-7 h-7 text-blue-500" />
            <span>Manage Tenants & Clients</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            View registered tenants, check visit booking activity, and manage access
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchClients();
          }}
          className="flex items-center gap-2"
        >
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by name, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 rounded-2xl py-2 pl-10 pr-4 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl text-xs font-bold shadow transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Clients Table */}
      <div className="bg-white dark:bg-dark-800 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-dark-700/60 border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase tracking-wider font-extrabold">
              <tr>
                <th className="py-4 px-6">Tenant Name</th>
                <th className="py-4 px-6">Contact Info</th>
                <th className="py-4 px-6">Inquiries Sent</th>
                <th className="py-4 px-6">Email OTP</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    Loading tenant records...
                  </td>
                </tr>
              ) : clients.length > 0 ? (
                clients.map((client) => (
                  <tr key={client._id} className="hover:bg-slate-50/50 dark:hover:bg-dark-700/40 transition">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={client.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'}
                          alt={client.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-blue-500/20"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white text-sm">{client.name}</p>
                          <p className="text-[11px] text-slate-400">{client.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                      <p>📞 {client.phone}</p>
                    </td>

                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                      {client.inquiryCount || 0} Visits Requested
                    </td>

                    <td className="py-4 px-6">
                      {client.isVerified ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 font-bold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                        </span>
                      ) : (
                        <span className="text-amber-500 font-bold text-[11px]">Unverified</span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          client.isSuspended
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {client.isSuspended ? 'Suspended' : 'Active'}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => handleToggleSuspend(client._id)}
                        className={`p-2 rounded-xl text-xs font-bold transition ${
                          client.isSuspended
                            ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600'
                            : 'bg-amber-50 hover:bg-amber-100 text-amber-600'
                        }`}
                        title={client.isSuspended ? 'Reactivate' : 'Suspend'}
                      >
                        <Ban className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteClient(client._id, client.name)}
                        className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                        title="Delete Client"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    No clients found.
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

export default ManageClientsPage;
