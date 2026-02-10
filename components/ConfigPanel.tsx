
import React from 'react';
import { Resolution, AspectRatio } from '../types';

interface ConfigPanelProps {
  resolution: Resolution;
  aspectRatio: AspectRatio;
  onResolutionChange: (res: Resolution) => void;
  onAspectRatioChange: (ar: AspectRatio) => void;
}

const resolutions: Resolution[] = ['1K', '2K', '4K'];
const aspectRatios: AspectRatio[] = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];

const ConfigPanel: React.FC<ConfigPanelProps> = ({
  resolution,
  aspectRatio,
  onResolutionChange,
  onAspectRatioChange
}) => {
  return (
    <div className="flex flex-col gap-4 mb-6">
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Quality</label>
        <div className="flex gap-2">
          {resolutions.map((res) => (
            <button
              key={res}
              onClick={() => onResolutionChange(res)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                resolution === res 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
              }`}
            >
              {res}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Aspect Ratio</label>
        <div className="grid grid-cols-4 gap-2">
          {aspectRatios.map((ar) => (
            <button
              key={ar}
              onClick={() => onAspectRatioChange(ar)}
              className={`py-2 px-1 rounded-lg text-xs font-medium transition-all ${
                aspectRatio === ar 
                  ? 'bg-zinc-100 text-zinc-900' 
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
              }`}
            >
              {ar}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConfigPanel;
