import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin, Heart, ShieldCheck, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
                <Home className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">RentalHub</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Tamil Nadu's modern rental home management platform connecting verified owners and quality tenants across Chennai, Coimbatore, Madurai, Trichy, Salem, and beyond with instant visit bookings and secure OTP verification.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-emerald-400">
              <span className="flex items-center gap-1.5 bg-emerald-950/80 px-3 py-1.5 rounded-full border border-emerald-800">
                <ShieldCheck className="w-4 h-4" /> 100% Verified Properties
              </span>
              <span className="flex items-center gap-1.5 bg-brand-950/80 text-rose-300 px-3 py-1.5 rounded-full border border-brand-900">
                <Sparkles className="w-4 h-4" /> Zero Brokerage Direct Connect
              </span>
            </div>
          </div>

          {/* Popular Cities */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Tamil Nadu Cities</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/explore?city=Chennai" className="hover:text-brand-400 transition">Homes in Chennai</Link></li>
              <li><Link to="/explore?city=Coimbatore" className="hover:text-brand-400 transition">Flats in Coimbatore</Link></li>
              <li><Link to="/explore?city=Madurai" className="hover:text-brand-400 transition">Houses in Madurai</Link></li>
              <li><Link to="/explore?city=Tiruchirappalli" className="hover:text-brand-400 transition">Apartments in Trichy</Link></li>
              <li><Link to="/explore?city=Salem" className="hover:text-brand-400 transition">Villas in Salem</Link></li>
              <li><Link to="/explore?city=Ooty" className="hover:text-brand-400 transition">Cottages in Ooty</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/explore" className="hover:text-brand-400 transition">Explore All Rentals</Link></li>
              <li><Link to="/register?role=owner" className="hover:text-brand-400 transition">Host your Property</Link></li>
              <li><Link to="/client/favorites" className="hover:text-brand-400 transition">Saved Wishlists</Link></li>
              <li><Link to="/login" className="hover:text-brand-400 transition">Owner & Tenant Login</Link></li>
              <li><Link to="/forgot-password" className="hover:text-brand-400 transition">Forgot Password</Link></li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400" />
                <span>support@rentalhub.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>+91 (044) 4000-RENT</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>OMR IT Expressway, Chennai</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RentalHub Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
