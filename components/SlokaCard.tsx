import React from 'react';
import { Sloka } from '../types';
import { Atom } from 'lucide-react';

interface SlokaCardProps {
  sloka: Sloka;
  index: number;
}

export const SlokaCard: React.FC<SlokaCardProps> = ({ sloka, index }) => {
  return (
    <div 
      className="bg-gradient-to-br from-[#ffd700]/10 to-[#ff8c00]/5 border-l-4 border-[#ffd700] rounded-r-lg p-8 mb-8 relative overflow-hidden group hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all duration-500"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative z-10">
        <div className="mb-4">
          <span className="text-[#8b7355] text-xs font-bold italic tracking-wider uppercase block mb-2">
            {sloka.source}
          </span>
          
          {/* Sanskrit Text */}
          <p className="text-2xl md:text-3xl text-[#ffd700] font-serif italic mb-4 leading-relaxed">
            "{sloka.sanskrit}"
          </p>
          <p className="text-[#c9b896] text-sm md:text-base italic mb-6 opacity-80">
            ({sloka.transliteration})
          </p>
        </div>

        {/* Translation */}
        <div className="mb-6 pl-4 border-l-2 border-[#ffd700]/30">
          <p className="text-[#d4af37] text-lg font-medium">
            "{sloka.meaning}"
          </p>
        </div>

        {/* Explanation */}
        <p className="text-[#f0e6d2] leading-relaxed mb-6">
           {sloka.scientificContext}
        </p>

        {/* Modern Relevance Box - Always Visible */}
        <div className="mt-6 bg-[#4b0082]/20 border border-[#9370db]/30 rounded-lg p-6">
           <h4 className="text-[#dda0dd] font-bold mb-3 flex items-center gap-2">
              <Atom className="w-4 h-4" /> Modern Relevance
           </h4>
           <p className="text-[#e6e6fa] text-sm leading-relaxed">
              {sloka.modernRelevance}
           </p>
        </div>
      </div>
    </div>
  );
};
