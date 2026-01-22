import React, { useState } from 'react';
import { ComparisonData } from '../../types';
import { AlertTriangle, Sparkles, RefreshCw } from 'lucide-react';

interface ComparisonSliderProps {
  data: ComparisonData;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ data }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="w-full max-w-3xl mx-auto h-[500px] perspective-1000 group cursor-pointer" 
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front Face (Before) */}
        <div className="absolute inset-0 backface-hidden bg-red-50/80 border border-red-100 rounded-2xl p-8 flex flex-col shadow-lg">
           <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-red-100 rounded-lg text-red-600">
                   <AlertTriangle size={24} />
                </div>
                <span className="text-red-900 font-bold tracking-tight text-lg">BEFORE</span>
              </div>
              <span className="text-xs font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full uppercase tracking-wider">High Risk</span>
           </div>
           
           <p className="font-serif text-2xl text-slate-800 mb-8 leading-relaxed flex-grow">"{data.before}"</p>
           
           <div className="bg-white/90 rounded-xl p-5 border border-red-100 shadow-sm">
             <h4 className="text-xs font-bold text-red-700 uppercase mb-2 tracking-wide">Why this is dangerous</h4>
             <p className="text-base text-slate-600 leading-relaxed">{data.beforeReason}</p>
           </div>

           <div className="mt-3 flex items-center justify-center gap-2 text-red-400 text-sm font-medium animate-pulse">
             <RefreshCw size={16} />
             <span>Hover to flip and see the solution</span>
           </div>
        </div>

        {/* Back Face (After) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-emerald-50/80 border border-emerald-100 rounded-2xl p-8 flex flex-col shadow-lg">
           <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                   <Sparkles size={24} />
                </div>
                <span className="text-emerald-900 font-bold tracking-tight text-lg">AFTER</span>
              </div>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">Negotiation-Ready</span>
           </div>
           
           <p className="font-serif text-2xl text-slate-800 mb-8 leading-relaxed flex-grow">"{data.after}"</p>
           
           <div className="bg-white/90 rounded-xl p-5 border border-emerald-100 shadow-sm">
             <h4 className="text-xs font-bold text-emerald-700 uppercase mb-2 tracking-wide">The fix</h4>
             <p className="text-base text-slate-600 leading-relaxed">{data.afterReason}</p>
           </div>

           <div className="mt-3 flex items-center justify-center gap-2 text-emerald-500 text-sm font-medium">
             <RefreshCw size={16} />
             <span>Mouse out to flip back</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ComparisonSlider;