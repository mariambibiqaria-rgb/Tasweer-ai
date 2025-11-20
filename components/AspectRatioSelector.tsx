import React from 'react';
import { Monitor, Smartphone, Square, LayoutTemplate, Crop } from 'lucide-react';
import { ASPECT_RATIOS } from '../constants';
import { AspectRatioOption } from '../types';

interface AspectRatioSelectorProps {
  selectedRatio: string;
  onSelect: (value: "1:1" | "3:4" | "4:3" | "9:16" | "16:9") => void;
}

const iconMap: Record<string, React.ElementType> = {
  'Monitor': Monitor,
  'Smartphone': Smartphone,
  'Square': Square,
  'LayoutTemplate': LayoutTemplate,
  'Crop': Crop
};

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedRatio, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full">
      {ASPECT_RATIOS.map((option) => {
        const Icon = iconMap[option.icon];
        const isSelected = selectedRatio === option.value;

        return (
          <button
            key={option.id}
            onClick={() => onSelect(option.value)}
            className={`
              relative group flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300
              ${isSelected 
                ? 'bg-indigo-600/10 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)]' 
                : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
              }
            `}
          >
            <div className={`mb-3 p-2 rounded-full transition-colors ${isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-400 group-hover:text-slate-200'}`}>
              <Icon size={20} />
            </div>
            <span className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
              {option.label}
            </span>
            <span className="text-xs text-slate-500 mt-1">{option.value}</span>
            
            {isSelected && (
              <div className="absolute inset-0 rounded-2xl border-2 border-indigo-500 pointer-events-none" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default AspectRatioSelector;
