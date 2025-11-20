import React, { useState, useRef } from 'react';
import { Wand2, Image as ImageIcon, History, Trash2 } from 'lucide-react';
import Header from './components/Header';
import AspectRatioSelector from './components/AspectRatioSelector';
import ImageDisplay from './components/ImageDisplay';
import { generateImage, enhancePrompt } from './services/geminiService';
import { GeneratedImage, GenerationStatus } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "3:4" | "4:3" | "9:16" | "16:9">('16:9');
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Use ref to auto-scroll to result on mobile
  const resultRef = useRef<HTMLDivElement>(null);

  const handleEnhancePrompt = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    try {
      const enhanced = await enhancePrompt(prompt);
      setPrompt(enhanced);
    } catch (e) {
      // Silently fail or show toast
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
        setError("Please enter a description for your image.");
        return;
    }
    
    setError(null);
    setStatus(GenerationStatus.GENERATING);
    
    // Scroll to result area on mobile so user sees loader
    if (window.innerWidth < 768) {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }

    try {
      const image = await generateImage(prompt, aspectRatio);
      setCurrentImage(image);
      setHistory(prev => [image, ...prev]);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
      setStatus(GenerationStatus.ERROR);
    }
  };

  const handleHistorySelect = (img: GeneratedImage) => {
    setCurrentImage(img);
    setPrompt(img.prompt);
    // Note: We purposefully don't change the aspect ratio selector to match history 
    // unless we want to regenerate. For viewing, we just view. 
    // Actually, let's set it so if they regenerate it matches.
    setAspectRatio(img.aspectRatio as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearHistory = () => {
      if(confirm("Are you sure you want to clear your history?")) {
          setHistory([]);
      }
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* LEFT COLUMN: Controls */}
          <div className="w-full lg:w-5/12 flex flex-col gap-8">
            
            {/* 1. Prompt Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2 text-white">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-xs font-bold">1</span>
                  Describe your vision
                </h2>
                <button 
                  onClick={handleEnhancePrompt}
                  disabled={isEnhancing || !prompt.trim()}
                  className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors disabled:opacity-50"
                >
                  <Wand2 size={12} className={isEnhancing ? "animate-spin" : ""} />
                  {isEnhancing ? "Enhancing..." : "Auto-Enhance"}
                </button>
              </div>
              
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A futuristic city on Mars with neon lights and flying cars..."
                  className="w-full h-32 bg-slate-800/50 border border-slate-700 rounded-2xl p-4 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-base leading-relaxed"
                />
                <div className="absolute bottom-3 right-3 text-xs text-slate-500">
                  {prompt.length} chars
                </div>
              </div>
            </section>

            {/* 2. Aspect Ratio Section */}
            <section>
              <h2 className="text-xl font-semibold flex items-center gap-2 text-white mb-4">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-xs font-bold">2</span>
                Choose Format
              </h2>
              <AspectRatioSelector 
                selectedRatio={aspectRatio} 
                onSelect={setAspectRatio} 
              />
            </section>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={status === GenerationStatus.GENERATING}
              className={`
                w-full py-4 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-900/20 transition-all transform active:scale-[0.98]
                flex items-center justify-center gap-2
                ${status === GenerationStatus.GENERATING 
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white hover:shadow-indigo-500/25'
                }
              `}
            >
              {status === GenerationStatus.GENERATING ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 size={20} />
                  Generate Image
                </>
              )}
            </button>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* History Section (Desktop only here, purely list) */}
            {history.length > 0 && (
              <section className="hidden lg:block mt-4 pt-8 border-t border-slate-800">
                 <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-300 flex items-center gap-2">
                    <History size={18} /> Recent Creations
                    </h3>
                    <button onClick={clearHistory} className="text-slate-500 hover:text-red-400 transition-colors">
                        <Trash2 size={16} />
                    </button>
                 </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {history.map((img) => (
                    <button 
                      key={img.id}
                      onClick={() => handleHistorySelect(img)}
                      className={`
                        relative aspect-square rounded-lg overflow-hidden border border-slate-800 transition-all hover:border-indigo-500
                        ${currentImage?.id === img.id ? 'ring-2 ring-indigo-500' : ''}
                      `}
                    >
                      <img src={img.url} alt="history" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT COLUMN: Display */}
          <div className="w-full lg:w-7/12" ref={resultRef}>
             <div className="sticky top-24">
                <ImageDisplay 
                  image={currentImage} 
                  isLoading={status === GenerationStatus.GENERATING}
                  onRegenerate={handleGenerate}
                />
                
                {/* Mobile History */}
                {history.length > 0 && (
                  <div className="lg:hidden mt-8">
                    <h3 className="text-lg font-semibold text-slate-300 mb-3 flex items-center gap-2">
                      <History size={18} /> Recent
                    </h3>
                    <div className="flex gap-3 overflow-x-auto pb-4 snap-x">
                      {history.map((img) => (
                        <button 
                            key={img.id}
                            onClick={() => handleHistorySelect(img)}
                            className="snap-start flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border border-slate-700 relative"
                        >
                            <img src={img.url} alt="history" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
