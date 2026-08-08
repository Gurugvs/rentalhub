import React, { useState } from 'react';
import { Calendar, Clock, Send, ShieldCheck, User, Phone, Mail } from 'lucide-react';
import Modal from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';

const InquiryModal = ({ isOpen, onClose, property }) => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [visitDate, setVisitDate] = useState('');
  const [message, setMessage] = useState(
    'Hi, I would like to schedule a physical house visit and learn more about this property.'
  );
  const [clientName, setClientName] = useState(user?.name || '');
  const [clientPhone, setClientPhone] = useState(user?.phone || '');
  const [clientEmail, setClientEmail] = useState(user?.email || '');
  const [submitting, setSubmitting] = useState(false);

  // Set default visit date to tomorrow
  const minDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const handleSubmitInquiry = async (e) => {
    e.preventDefault();
    if (!visitDate) {
      toast.error('Please select your preferred house visit date.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/inquiries', {
        propertyId: property._id,
        visitDate,
        message,
        clientName,
        clientPhone,
        clientEmail,
      });

      toast.success(res.data.message || 'Visit request submitted successfully!');
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Book a House Visit & Inquire">
      <form onSubmit={handleSubmitInquiry} className="space-y-5">
        
        {/* Property Brief */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-dark-700 rounded-2xl border border-slate-200 dark:border-slate-700">
          <img
            src={property?.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=200&q=80'}
            alt="prop"
            className="w-16 h-14 object-cover rounded-xl shrink-0"
          />
          <div className="overflow-hidden">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">{property?.title}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              ₹{property?.rent?.toLocaleString('en-IN')}/mo • {property?.city}
            </p>
          </div>
        </div>

        {/* Date Selection */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
            Preferred Visit Date *
          </label>
          <div className="relative">
            <input
              type="date"
              min={minDate}
              required
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
              className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-xl py-2.5 px-4 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Visits are subject to property owner confirmation.</p>
        </div>

        {/* Contact Info (Pre-filled from auth) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Mobile Number
            </label>
            <input
              type="text"
              required
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
            />
          </div>
        </div>

        {/* Custom Message */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
            Message or Specific Questions
          </label>
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
          />
        </div>

        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>Your contact details are securely transmitted directly to the verified owner with zero spam.</span>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/25 flex items-center gap-2 transition disabled:opacity-50"
          >
            {submitting ? (
              <span>Sending...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Confirm Visit Request</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default InquiryModal;
