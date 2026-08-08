import React, { useState } from 'react';
import { Grid, X, ChevronLeft, ChevronRight, Share2, Heart, Play, Video } from 'lucide-react';

const PropertyGallery = ({ images = [], title = 'Property Gallery', video = '' }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const displayImages = images.length > 0 ? images : [
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
  ];

  const openLightbox = (index = 0) => {
    setActivePhotoIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="relative">
      {/* 5-Photo Mosaic Grid Layout (Airbnb Style) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 rounded-3xl overflow-hidden h-[340px] md:h-[460px]">
        {/* Main Large Image */}
        <div
          onClick={() => openLightbox(0)}
          className="md:col-span-2 h-full overflow-hidden cursor-pointer relative group"
        >
          <img
            src={displayImages[0]}
            alt={`${title} - 1`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        </div>

        {/* 4 Smaller Images */}
        <div className="hidden md:grid col-span-2 grid-cols-2 gap-2.5 h-full">
          {displayImages.slice(1, 5).map((img, idx) => (
            <div
              key={idx + 1}
              onClick={() => openLightbox(idx + 1)}
              className="h-full overflow-hidden cursor-pointer relative group"
            >
              <img
                src={img}
                alt={`${title} - ${idx + 2}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Buttons: Video Tour & Show Photos */}
      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
        {video && (
          <button
            type="button"
            onClick={() => setVideoModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-900/90 hover:bg-slate-900 text-rose-300 hover:text-white backdrop-blur-md rounded-xl text-xs font-bold shadow-airbnb hover:scale-105 active:scale-95 transition border border-white/20 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current text-rose-400" />
            <span>Watch Video Tour</span>
          </button>
        )}

        <button
          onClick={() => openLightbox(0)}
          className="flex items-center gap-2 px-4 py-2 bg-white/95 dark:bg-dark-900/95 backdrop-blur-md rounded-xl text-xs font-bold text-slate-900 dark:text-white shadow-airbnb hover:scale-105 active:scale-95 transition"
        >
          <Grid className="w-4 h-4" />
          <span>Show all {displayImages.length} photos</span>
        </button>
      </div>

      {/* Video Modal */}
      {videoModalOpen && video && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 text-white">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-sm sm:text-base line-clamp-1">{title} - Video Tour</h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <video
                src={video}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8 animate-fade-in">
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white pb-4 border-b border-white/10">
            <span className="text-sm font-semibold tracking-wide">
              {activePhotoIndex + 1} / {displayImages.length}
            </span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Central Active Image */}
          <div className="relative flex items-center justify-center flex-1 max-h-[75vh] my-auto">
            <button
              onClick={() =>
                setActivePhotoIndex((prev) =>
                  prev === 0 ? displayImages.length - 1 : prev - 1
                )
              }
              className="absolute left-2 sm:left-6 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={displayImages[activePhotoIndex]}
              alt={`Photo ${activePhotoIndex + 1}`}
              className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl"
            />

            <button
              onClick={() =>
                setActivePhotoIndex((prev) =>
                  prev === displayImages.length - 1 ? 0 : prev + 1
                )
              }
              className="absolute right-2 sm:right-6 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Thumbnails */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 no-scrollbar">
            {displayImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActivePhotoIndex(i)}
                className={`w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                  i === activePhotoIndex
                    ? 'border-brand-500 scale-105'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyGallery;
