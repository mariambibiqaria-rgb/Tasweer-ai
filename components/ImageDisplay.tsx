import React, { useState } from 'react';
import { Download, RefreshCw, Maximize2, Check } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ImageDisplayProps {
  image: GeneratedImage | null;
  isLoading: boolean;
  onRegenerate: () => void;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ image, isLoading, onRegenerate }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!image) return;
    
    setIsDownloading(true);
    
    try {
      const link = document.createElement('a');
      link.href = image.url;
      link.download = `tasveer-ai-${image.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Reset icon after 2 seconds
      setTimeout(() => setIsDownloading(false), 2000);
    } catch (e) {
      console.error("Download failed", e);
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full h-[400px] sm:h-[600px] bg-slate-900 rounded-3xl border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent animate-pulse" />
        
        {/* Loading Spinner */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
          <h3 className="text-xl font-semibold text-white mb-2">Creating Masterpiece...</h3>
          <p className="text-slate-400 text-sm">Mixing pixels, applying style, adjusting ratio.</p>
        </div>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="w-full h-[400px] sm:h-[600px] bg-slate-800/30 rounded-3xl border border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-500">
        <div className="bg-slate-800 p-4 rounded-full mb-4">
          <Maximize2 size={32} className="opacity-50" />
        </div>
        <p className="text-lg font-medium">Your imagination awaits</p>
        <p className="text-sm opacity-60">Select a ratio and enter a prompt to begin.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="relative group w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
        {/* Background Blur Effect for Fill */}
        <div 
          className="absolute inset-0 opacity-20 blur-3xl scale-110"
          style={{ backgroundImage: `url(${image.url})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        
        {/* Main Image Container - Keeps aspect ratio but fits within max height */}
        <div className="relative z-10 flex items-center justify-center min-h-[300px] sm:min-h-[500px] max-h-[80vh] p-4">
          <img 
            src={image.url} 
            alt={image.prompt}
            className="max-w-full max-h-[70vh] rounded-lg shadow-2xl object-contain transition-transform duration-500 group-hover:scale-[1.01]" 
          />
        </div>

        {/* Overlay Actions (Desktop) */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-between items-end z-20">
          <div className="flex-1 mr-4">
            <p className="text-white text-sm font-medium line-clamp-2 drop-shadow-md">{image.prompt}</p>
          </div>
          <div className="flex gap-2">
             <button 
              onClick={handleDownload}
              className={`
                p-3 rounded-xl transition-all shadow-lg flex items-center gap-2 font-semibold
                ${isDownloading 
                  ? 'bg-green-500 text-white' 
                  : 'bg-white text-slate-900 hover:bg-indigo-50'
                }
              `}
              title="Download Image"
            >
              {isDownloading ? <Check size={18} /> : <Download size={18} />}
              <span className="hidden sm:inline">
                {isDownloading ? 'Downloaded' : 'Download'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Quick Actions Row (Outside image for easier access) */}
      <div className="flex justify-end gap-3 sm:hidden">
         <button 
          onClick={handleDownload}
          className={`
            flex-1 py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors
            ${isDownloading
              ? 'bg-green-600 text-white'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }
          `}
        >
          {isDownloading ? <Check size={18} /> : <Download size={18} />} 
          {isDownloading ? 'Downloaded' : 'Download'}
        </button>
        <button 
          onClick={onRegenerate}
          className="py-3 px-4 bg-slate-800 text-slate-200 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-700"
          title="Regenerate"
        >
           <RefreshCw size={18} />
        </button>
      </div>
    </div>
  );
};

export default ImageDisplay;