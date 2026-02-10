
import React, { useState, useCallback } from 'react';
import ApiKeyGate from './components/ApiKeyGate';
import ConfigPanel from './components/ConfigPanel';
import PromptBar from './components/PromptBar';
import WallpaperGrid from './components/WallpaperGrid';
import ImageModal from './components/ImageModal';
import { Resolution, AspectRatio, Wallpaper, GenerationConfig } from './types';
import { generateWallpaper } from './services/geminiService';

function App() {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const [remixReference, setRemixReference] = useState<Wallpaper | null>(null);
  const [config, setConfig] = useState<GenerationConfig>({
    resolution: '1K',
    aspectRatio: '9:16'
  });
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Generate 4 variations in parallel
      const generationPromises = Array.from({ length: 4 }).map(() => 
        generateWallpaper(prompt, config, remixReference?.url)
      );

      const results = await Promise.all(generationPromises);
      
      const newWallpapers: Wallpaper[] = results.map((res) => ({
        id: Math.random().toString(36).substring(7),
        url: res.url,
        base64: res.base64,
        prompt: prompt,
        timestamp: Date.now()
      }));

      setWallpapers((prev) => [...newWallpapers, ...prev]);
      setRemixReference(null); // Clear remix after use
    } catch (err: any) {
      if (err.message === "API_KEY_EXPIRED") {
        window.aistudio.openSelectKey();
      } else {
        setError("Failed to generate wallpapers. Please try again.");
        console.error(err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemix = (wp: Wallpaper) => {
    setRemixReference(wp);
    // Scroll to bottom prompt bar
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <ApiKeyGate>
      <div className="min-h-screen pb-40">
        {/* Header */}
        <header className="p-6 sticky top-0 z-30 glass">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
                <i className="fa-solid fa-paintbrush text-white"></i>
              </div>
              <h1 className="text-2xl font-black tracking-tight text-white">
                VIBEPAPER<span className="text-blue-500">AI</span>
              </h1>
            </div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest border border-zinc-800 px-3 py-1 rounded-full">
              Powered by Gemini 3
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto p-6">
          {error && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-800/50 rounded-xl text-red-400 text-sm flex items-center gap-3">
              <i className="fa-solid fa-circle-exclamation"></i>
              {error}
            </div>
          )}

          <ConfigPanel 
            resolution={config.resolution}
            aspectRatio={config.aspectRatio}
            onResolutionChange={(res) => setConfig({ ...config, resolution: res })}
            onAspectRatioChange={(ar) => setConfig({ ...config, aspectRatio: ar })}
          />

          <WallpaperGrid 
            wallpapers={wallpapers}
            onSelect={setSelectedWallpaper}
            aspectRatio={config.aspectRatio}
            isLoading={isLoading}
          />
        </main>

        <PromptBar 
          onGenerate={handleGenerate}
          isLoading={isLoading}
          isRemixing={!!remixReference}
          onCancelRemix={() => setRemixReference(null)}
        />

        <ImageModal 
          wallpaper={selectedWallpaper}
          onClose={() => setSelectedWallpaper(null)}
          onRemix={handleRemix}
        />
      </div>
    </ApiKeyGate>
  );
}

export default App;
