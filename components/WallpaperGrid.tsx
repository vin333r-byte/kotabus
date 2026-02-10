
import React from 'react';
import { Wallpaper, AspectRatio } from '../types';

interface WallpaperGridProps {
  wallpapers: Wallpaper[];
  onSelect: (wp: Wallpaper) => void;
  aspectRatio: AspectRatio;
  isLoading: boolean;
}

const WallpaperGrid: React.FC<WallpaperGridProps> = ({ wallpapers, onSelect, aspectRatio, isLoading }) => {
  // Map aspect ratio to tailwind ratio classes if needed, or just let the container handle it
  const getAspectRatioClass = (ar: AspectRatio) => {
    switch (ar) {
      case '9:16': return 'aspect-[9/16]';
      case '16:9': return 'aspect-[16/9]';
      case '1:1': return 'aspect-square';
      case '4:3': return 'aspect-[4/3]';
      case '3:4': return 'aspect-[3/4]';
      case '2:3': return 'aspect-[2/3]';
      case '3:2': return 'aspect-[3/2]';
      case '21:9': return 'aspect-[21/9]';
      default: return 'aspect-[9/16]';
    }
  };

  if (wallpapers.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-zinc-600 px-6 text-center">
        <div className="w-20 h-20 bg-zinc-900/50 rounded-full flex items-center justify-center mb-6">
          <i className="fa-solid fa-image text-3xl"></i>
        </div>
        <h3 className="text-xl font-medium text-zinc-400 mb-2">No wallpapers yet</h3>
        <p className="max-w-xs">Describe your vibe below and we'll generate 4 unique variations for you.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-32">
      {wallpapers.map((wp) => (
        <div
          key={wp.id}
          onClick={() => onSelect(wp)}
          className={`relative group cursor-pointer overflow-hidden rounded-2xl bg-zinc-900 ${getAspectRatioClass(aspectRatio)} ring-0 hover:ring-2 ring-blue-500 transition-all`}
        >
          <img
            src={wp.url}
            alt={wp.prompt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
             <span className="text-[10px] text-white/80 truncate font-medium">{wp.prompt}</span>
          </div>
        </div>
      ))}
      
      {isLoading && Array.from({ length: 4 }).map((_, i) => (
        <div 
          key={`skeleton-${i}`} 
          className={`bg-zinc-900 animate-pulse rounded-2xl ${getAspectRatioClass(aspectRatio)} flex items-center justify-center`}
        >
          <i className="fa-solid fa-sparkles text-zinc-800 text-3xl"></i>
        </div>
      ))}
    </div>
  );
};

export default WallpaperGrid;
