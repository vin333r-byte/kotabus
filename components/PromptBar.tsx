
import React, { useState } from 'react';

interface PromptBarProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  isRemixing: boolean;
  onCancelRemix: () => void;
}

const PromptBar: React.FC<PromptBarProps> = ({ onGenerate, isLoading, isRemixing, onCancelRemix }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 glass border-t border-zinc-800 z-40 pb-safe">
      <div className="max-w-2xl mx-auto flex flex-col gap-2">
        {isRemixing && (
          <div className="flex items-center justify-between px-3 py-1 bg-blue-900/30 text-blue-400 text-xs rounded-full border border-blue-800/50">
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
              Remixing selected image
            </span>
            <button onClick={onCancelRemix} className="hover:text-blue-200">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={isRemixing ? "Describe the remix vibe..." : "Describe your vibe (e.g. moody cyberpunk)..."}
            disabled={isLoading}
            className="flex-1 bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-zinc-600"
          />
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-lg"
          >
            {isLoading ? (
              <i className="fa-solid fa-circle-notch fa-spin"></i>
            ) : (
              <i className="fa-solid fa-arrow-up"></i>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PromptBar;
