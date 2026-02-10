
import React from 'react';
import { Wallpaper } from '../types';

interface ImageModalProps {
  wallpaper: Wallpaper | null;
  onClose: () => void;
  onRemix: (wp: Wallpaper) => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ wallpaper, onClose, onRemix }) => {
  if (!wallpaper) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = wallpaper.url;
    link.download = `vibepaper-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-zinc-950">
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 glass-none">
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur-md"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
        <div className="px-4 py-2 bg-black/40 rounded-full backdrop-blur-md text-[10px] uppercase tracking-widest font-semibold text-white/70">
          Wallpaper Preview
        </div>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
        <img
          src={wallpaper.url}
          alt={wallpaper.prompt}
          className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
        />
      </div>

      <div className="p-6 glass border-t border-zinc-800 flex flex-col gap-4">
        <div className="text-sm text-zinc-400 italic text-center">
          "{wallpaper.prompt}"
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => {
                onRemix(wallpaper);
                onClose();
            }}
            className="flex-1 bg-zinc-100 text-zinc-900 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all hover:bg-white"
          >
            <i className="fa-solid fa-wand-magic-sparkles"></i>
            Remix
          </button>
          <button
            onClick={handleDownload}
            className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all hover:bg-blue-500 shadow-lg shadow-blue-900/20"
          >
            <i className="fa-solid fa-download"></i>
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
