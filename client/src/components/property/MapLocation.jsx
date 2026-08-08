import React from 'react';
import { MapPin, Navigation, ExternalLink, ShieldAlert, Bus, ShoppingBag, Coffee } from 'lucide-react';

const MapLocation = ({ mapLocation, address, city, state, pincode }) => {
  const lat = mapLocation?.lat || 19.076;
  const lng = mapLocation?.lng || 72.8777;
  const fullAddress = address ? `${address}, ${city}, ${state} - ${pincode}` : `${city}, ${state}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  return (
    <div className="bg-white dark:bg-dark-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-brand-500" />
            <span>Where you'll be</span>
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{fullAddress}</p>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-dark-700 dark:hover:bg-dark-600 text-slate-800 dark:text-white text-xs font-bold rounded-xl transition self-start sm:self-auto"
        >
          <Navigation className="w-4 h-4 text-brand-500" />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3 h-3 text-slate-400" />
        </a>
      </div>

      {/* Styled Interactive Map Container */}
      <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-slate-100 dark:bg-dark-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
        {/* OpenStreetMap / Mapbox Embed iframe */}
        <iframe
          title="Property Location Map"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={`https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=14&output=embed`}
          className="w-full h-full filter saturate-150 contrast-105"
        />

        {/* Floating Location Overlay */}
        <div className="absolute bottom-3 left-3 bg-white/95 dark:bg-dark-900/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-white flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse" />
          <span>Coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}</span>
        </div>
      </div>

      {/* Neighborhood Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-dark-700/60 border border-slate-100 dark:border-slate-700/60">
          <Bus className="w-5 h-5 text-blue-500 shrink-0" />
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Transit Hub</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Under 800m to Metro / Bus</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-dark-700/60 border border-slate-100 dark:border-slate-700/60">
          <ShoppingBag className="w-5 h-5 text-purple-500 shrink-0" />
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Daily Needs</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Supermarket & Pharmacy &lt; 200m</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-dark-700/60 border border-slate-100 dark:border-slate-700/60">
          <Coffee className="w-5 h-5 text-amber-500 shrink-0" />
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Cafes & Dining</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Vibrant dining hotspots</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapLocation;
