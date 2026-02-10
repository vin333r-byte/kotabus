
import React, { useState, useEffect } from 'react';

interface ApiKeyGateProps {
  children: React.ReactNode;
}

declare global {
  /* Fix: Define the AIStudio interface to allow proper type alignment and merging */
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    /* Fix: Use the named AIStudio interface and add 'readonly' to match identical modifiers in existing declarations */
    readonly aistudio: AIStudio;
  }
}

const ApiKeyGate: React.FC<ApiKeyGateProps> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  const checkKey = async () => {
    const isSelected = await window.aistudio.hasSelectedApiKey();
    setHasKey(isSelected);
  };

  useEffect(() => {
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    await window.aistudio.openSelectKey();
    // Assuming success based on prompt instructions to mitigate race conditions
    setHasKey(true);
  };

  if (hasKey === null) return null;

  if (!hasKey) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950 p-6">
        <div className="max-w-md w-full glass p-8 rounded-3xl text-center">
          <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <i className="fa-solid fa-key text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold mb-4">API Key Required</h2>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            High-quality image generation requires a selected API key from a paid GCP project. 
            Please select your key to continue.
          </p>
          <div className="space-y-4">
            <button
              onClick={handleSelectKey}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-blue-900/20"
            >
              Select API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Learn more about billing <i className="fa-solid fa-arrow-up-right-from-square ml-1 text-[10px]"></i>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ApiKeyGate;
