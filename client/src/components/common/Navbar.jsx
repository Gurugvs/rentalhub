import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Search,
  Heart,
  Calendar,
  Building2,
  ShieldAlert,
  User,
  LogOut,
  Sun,
  Moon,
  PlusCircle,
  Menu,
  X,
  Compass,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const { user, isAuthenticated, isOwner, isAdmin, isClient, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      navigate(`/explore?search=${encodeURIComponent(quickSearch.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-dark-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform">
              <Home className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-brand-600 to-rose-500 bg-clip-text text-transparent">
                RentalHub
              </span>
              <span className="text-[10px] font-semibold text-slate-400 -mt-1 tracking-widest uppercase">
                Tamil Nadu Homes
              </span>
            </div>
          </Link>

          {/* Airbnb-style Floating Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 rounded-full py-2 px-3 shadow-sm hover:shadow-md transition-all duration-200 max-w-md w-full"
          >
            <input
              type="text"
              placeholder="Search by city, locality, BHK (e.g. Chennai, OMR, 2 BHK, Coimbatore)..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="bg-transparent border-none text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full pl-3"
            />
            <button
              type="submit"
              aria-label="Search properties"
              className="w-9 h-9 rounded-full bg-brand-500 hover:bg-brand-600 flex items-center justify-center text-white shrink-0 ml-2 transition-transform active:scale-95 shadow-md shadow-brand-500/30"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Navigation & Action Controls */}
          <div className="flex items-center gap-3">
            
            {/* Explore Link */}
            <Link
              to="/explore"
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-dark-800 transition"
            >
              <Compass className="w-4 h-4 text-brand-500" />
              <span>Explore</span>
            </Link>

            {/* List Property / Host shortcut */}
            {(!isAuthenticated || isOwner || isAdmin) && (
              <Link
                to={isAuthenticated ? '/owner/add-property' : '/register?role=owner'}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-brand-50 hover:bg-brand-100 text-brand-600 dark:bg-brand-950/60 dark:hover:bg-brand-900/60 dark:text-brand-300 transition"
              >
                <PlusCircle className="w-4 h-4" />
                <span>List Property</span>
              </Link>
            )}

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-800 transition"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* User Dropdown / Auth State */}
            {isAuthenticated && user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 p-1.5 pl-3 border border-slate-200 dark:border-slate-700 rounded-full hover:shadow-md transition bg-white dark:bg-dark-800"
                >
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 hidden sm:inline max-w-[100px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  <div className="relative">
                    <img
                      src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-500/30"
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-dark-800 ${
                        user.role === 'admin'
                          ? 'bg-purple-500'
                          : user.role === 'owner'
                          ? 'bg-emerald-500'
                          : 'bg-blue-500'
                      }`}
                    />
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400 mr-1" />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-white dark:bg-dark-800 shadow-airbnb-hover border border-slate-200/80 dark:border-slate-700/80 py-2 text-sm z-50 animate-slide-up">
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700/60">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-xs text-slate-400 truncate">{user.email}</p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-brand-500/10 text-brand-600 dark:text-brand-400">
                          {user.role}
                        </span>
                        {user.isVerified && (
                          <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                            ✓ Verified
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Role Specific Portals */}
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-dark-700/60 text-purple-600 dark:text-purple-400 font-medium"
                      >
                        <ShieldAlert className="w-4 h-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}

                    {(isOwner || isAdmin) && (
                      <>
                        <Link
                          to="/owner"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-dark-700/60 text-slate-700 dark:text-slate-200"
                        >
                          <Building2 className="w-4 h-4 text-emerald-500" />
                          <span>Owner Dashboard</span>
                        </Link>
                        <Link
                          to="/owner/properties"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-dark-700/60 text-slate-700 dark:text-slate-200"
                        >
                          <Home className="w-4 h-4 text-slate-400" />
                          <span>My Properties</span>
                        </Link>
                        <Link
                          to="/owner/inquiries"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-dark-700/60 text-slate-700 dark:text-slate-200"
                        >
                          <Calendar className="w-4 h-4 text-slate-400" />
                          <span>Tenant Inquiries</span>
                        </Link>
                      </>
                    )}

                    {(isClient || isAdmin) && (
                      <>
                        <Link
                          to="/client"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-dark-700/60 text-slate-700 dark:text-slate-200"
                        >
                          <User className="w-4 h-4 text-blue-500" />
                          <span>Client Dashboard</span>
                        </Link>
                        <Link
                          to="/client/favorites"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-dark-700/60 text-slate-700 dark:text-slate-200"
                        >
                          <Heart className="w-4 h-4 text-rose-500" />
                          <span>My Wishlist</span>
                        </Link>
                        <Link
                          to="/client/inquiries"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-dark-700/60 text-slate-700 dark:text-slate-200"
                        >
                          <Calendar className="w-4 h-4 text-slate-400" />
                          <span>My Visit Bookings</span>
                        </Link>
                      </>
                    )}

                    <div className="border-t border-slate-100 dark:border-slate-700/60 my-1"></div>

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-medium text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-dark-800 transition"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/25 transition active:scale-95"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className="md:hidden p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search & Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800 animate-fade-in space-y-4">
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-100 dark:bg-dark-800 rounded-full px-3 py-2">
              <input
                type="text"
                placeholder="Search city, BHK, locality..."
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                className="bg-transparent border-none text-sm w-full focus:outline-none dark:text-white"
              />
              <button type="submit" className="p-2 bg-brand-500 text-white rounded-full">
                <Search className="w-4 h-4" />
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2 text-center text-sm font-medium">
              <Link to="/explore" className="p-2.5 bg-slate-100 dark:bg-dark-800 rounded-xl">
                Explore Homes
              </Link>
              <Link to="/register?role=owner" className="p-2.5 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-300 rounded-xl">
                List Your Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
