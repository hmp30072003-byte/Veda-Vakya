import React, { useState } from 'react';
import { STATIC_SLOKAS, SCHOLARS } from './data';
import { SlokaCard } from './components/SlokaCard';
import { ChatInterface } from './components/ChatInterface';
import { TopicCategory } from './types';
import { 
  Sparkles, Compass, Activity, 
  Scale, Binary, Leaf, MessageSquare, ArrowDown, BookOpen,
  ScrollText, Globe, Quote, Music, Triangle, FlaskConical, Feather, Layers
} from 'lucide-react';

// Map icons to topics
const topicConfig: Record<string, any> = {
  [TopicCategory.ASTRONOMY]: { icon: Compass, title: 'Celestial Mechanics & Time' },
  [TopicCategory.MATHEMATICS]: { icon: Binary, title: 'Mathematics & Sacred Geometry' },
  [TopicCategory.COSMOLOGY]: { icon: Sparkles, title: 'Cosmic Origins & Cycles' },
  [TopicCategory.PHYSICS]: { icon: AtomIcon, title: 'Atomic Theory & Energy' },
  [TopicCategory.MEDICINE]: { icon: Activity, title: 'The Science of Life (Ayurveda)' },
  [TopicCategory.GENERAL_SCIENCE]: { icon: Leaf, title: 'Ecological & Biological Wisdom' },
  [TopicCategory.METALLURGY]: { icon: Scale, title: 'Alchemy & Metallurgy' },
};

function AtomIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1" />
      <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" />
      <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" />
    </svg>
  );
}

const App: React.FC = () => {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-[#ffd700] selection:text-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-[#f0e6d2] overflow-x-hidden">
      
      {/* Hero Section */}
      <header className="min-h-screen flex flex-col items-center justify-center text-center p-8 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#ffd700] rounded-full filter blur-[150px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff8c00] rounded-full filter blur-[150px] opacity-5"></div>

        <div className="relative z-10 animate-[fadeIn_1.5s_ease-in]">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#ff8c00] to-[#ffd700] drop-shadow-[0_0_15px_rgba(255,215,0,0.3)] font-heading uppercase tracking-widest">
            Veda Vijnana
          </h1>
          <p className="text-xl md:text-2xl text-[#d4af37] max-w-3xl mx-auto font-serif italic mb-2">
            Unveiling the Scientific Brilliance of Ancient Vedic Wisdom
          </p>
          <p className="text-[#c9b896] mt-4 tracking-wider uppercase text-sm font-bold opacity-80">
            Mathematics • Astronomy • Cosmology • Medicine
          </p>
        </div>

        <div className="absolute bottom-10 animate-bounce text-[#ffd700]">
           <ArrowDown className="w-8 h-8 opacity-70" />
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* New Historical Context Section */}
        <section className="mb-32 animate-[fadeInUp_1s_ease-out]">
          <div className="bg-[#1a163a]/50 border border-[#ffd700]/10 rounded-3xl p-8 md:p-12 relative overflow-hidden backdrop-blur-sm">
            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffd700] rounded-full filter blur-[100px] opacity-5 pointer-events-none"></div>
            
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl text-[#ffd700] font-heading mb-6">The Eternal Flow of Knowledge</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mb-6"></div>
              <p className="text-[#d4af37] text-lg font-serif italic leading-relaxed">
                "Like the sacred Saraswati river, this wisdom flowed invisibly to nourish the roots of global civilization, bridging the ancient and the avant-garde."
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Origins & Flow */}
              <div className="space-y-12">
                 <div className="flex gap-5">
                    <div className="flex-shrink-0 p-4 bg-[#ffd700]/10 rounded-xl h-fit border border-[#ffd700]/20">
                      <ScrollText className="w-6 h-6 text-[#ffd700]" />
                    </div>
                    <div>
                      <h3 className="text-xl text-[#f0e6d2] font-bold mb-3 font-heading">The Dawn of Sruti</h3>
                      <p className="text-[#c9b896] text-sm leading-relaxed">
                        In the pre-dawn of civilization, Vedic Rishis encoded the laws of nature into the <em>Sruti</em> (oral tradition). This was not mere religion, but a rigorous method of preserving astronomical data and mathematical formulas through phonetic precision, ensuring knowledge survived millennia without written records.
                      </p>
                    </div>
                 </div>

                 <div className="flex gap-5">
                    <div className="flex-shrink-0 p-4 bg-[#ffd700]/10 rounded-xl h-fit border border-[#ffd700]/20">
                      <Globe className="w-6 h-6 text-[#ffd700]" />
                    </div>
                    <div>
                      <h3 className="text-xl text-[#f0e6d2] font-bold mb-3 font-heading">The Global Transmission</h3>
                      <p className="text-[#c9b896] text-sm leading-relaxed">
                        The light of Indian knowledge traveled West. The 'Arabic Numerals' that revolutionized mathematics originated in India. The navigational algorithms of the sea-faring age relied on Vedic trigonometry. From Baghdad to Bologna, the works of Aryabhatta and Brahmagupta silently shaped the scientific destiny of the world.
                      </p>
                    </div>
                 </div>
              </div>

              {/* Modern Impact */}
              <div className="bg-[#0f0c29]/60 border border-[#ffd700]/20 rounded-2xl p-8 relative">
                <h3 className="text-[#ffd700] font-bold mb-8 font-heading flex items-center gap-2">
                   <Sparkles className="w-4 h-4" /> Reverence of the Modern Mind
                </h3>
                
                <div className="space-y-8">
                  <div className="relative pl-6 border-l-2 border-[#ffd700]/30">
                     <div className="absolute -left-[9px] top-0 bg-[#0f0c29] p-1">
                        <Quote className="w-3 h-3 text-[#ffd700]" />
                     </div>
                     <p className="text-[#d4af37] text-sm italic mb-2 leading-relaxed">
                       "The multiplicity is only apparent. This is the doctrine of the Upanishads. And not of the Upanishads only..."
                     </p>
                     <p className="text-[#8b7355] text-xs font-bold uppercase tracking-widest">— Erwin Schrödinger <span className="text-[#6b7280] normal-case font-normal">(Nobel Laureate, Physics)</span></p>
                  </div>

                  <div className="relative pl-6 border-l-2 border-[#ffd700]/30">
                     <div className="absolute -left-[9px] top-0 bg-[#0f0c29] p-1">
                        <Quote className="w-3 h-3 text-[#ffd700]" />
                     </div>
                     <p className="text-[#d4af37] text-sm italic mb-2 leading-relaxed">
                       "Access to the Vedas is the greatest privilege this century may claim over all previous centuries."
                     </p>
                     <p className="text-[#8b7355] text-xs font-bold uppercase tracking-widest">— J. Robert Oppenheimer <span className="text-[#6b7280] normal-case font-normal">(Theoretical Physicist)</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Current State */}
            <div className="mt-16 pt-10 border-t border-[#ffd700]/10 text-center">
               <h3 className="text-[#f0e6d2] font-bold mb-4 font-heading text-xl">The Renaissance Today</h3>
               <p className="text-[#c9b896] text-sm max-w-3xl mx-auto leading-relaxed">
                 Today, the seal is broken. We are witnessing a resurgence where ancient linguistics inform modern Natural Language Processing (NLP), and Vedic cosmology aligns with the multiverse theory. The "Veda Vijnana" is no longer a relic, but a living framework being decoded by computer scientists and physicists seeking sustainable wisdom.
               </p>
            </div>
          </div>
        </section>
        
        {/* Evidence Cards Grid */}
        <section className="mb-32 animate-[fadeInUp_1s_ease-out]">
          <h2 className="text-4xl text-[#ffd700] text-center mb-16 relative font-heading">
             Empirical Foundations of Antiquity
            <span className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent"></span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">🔢</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Mathematical Precision</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">The Vedic seers conceptualized the abstract void (Shunya), the decimal system, and algebraic structures millennia before their adoption in the West.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">🌌</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Astronomical Mastery</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">Ancient texts rigorously charted planetary orbits, predicted eclipses, and calculated cosmic cycles with observations that rival modern precision.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">⚛️</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Subatomic Intuition</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">The Vaisheshika school proposed the 'Paramanu' (atom) as the indivisible building block of matter, foreshadowing quantum atomic theory.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">🌍</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Cosmic Architecture</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">Vedic cosmology envisioned a cyclical, multiverse reality operating on time scales of billions of years, aligning with modern astrophysics.</p>
            </div>
          </div>
        </section>

        {/* 4 Vedas Flowchart Section */}
        <section className="mb-32">
          <h2 className="text-4xl text-[#ffd700] text-center mb-16 relative font-heading">
             The Quadrivium of Vedic Science
             <span className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent"></span>
          </h2>
          
          <div className="flex flex-col items-center max-w-6xl mx-auto">
              {/* Root Node */}
              <div className="bg-gradient-to-r from-[#ffd700]/20 to-[#ff8c00]/20 border border-[#ffd700] px-8 py-4 rounded-full mb-12 relative shadow-[0_0_30px_rgba(255,215,0,0.2)]">
                  <span className="text-xl font-bold text-[#ffd700] font-heading tracking-widest">Vedic Knowledge Systems</span>
                  {/* Vertical line down */}
                  <div className="absolute left-1/2 -bottom-12 w-0.5 h-12 bg-gradient-to-b from-[#ffd700] to-[#ffd700]/30 -translate-x-1/2 hidden md:block"></div>
              </div>
              
              {/* Branching Connector (Desktop Only) */}
              <div className="relative w-full mb-12 hidden md:block">
                  <div className="border-t-2 border-[#ffd700]/30 absolute top-0 left-[12.5%] right-[12.5%] h-8"></div>
                  {/* Four vertical lines dropping from the horizontal bar */}
                  <div className="absolute top-0 left-[12.5%] w-0.5 h-8 bg-[#ffd700]/30"></div>
                  <div className="absolute top-0 left-[37.5%] w-0.5 h-8 bg-[#ffd700]/30"></div>
                  <div className="absolute top-0 right-[37.5%] w-0.5 h-8 bg-[#ffd700]/30"></div>
                  <div className="absolute top-0 right-[12.5%] w-0.5 h-8 bg-[#ffd700]/30"></div>
              </div>

              {/* The 4 Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full relative z-10">
                  
                  {/* Rig Veda */}
                  <div className="bg-[#1a163a] border-t-4 border-[#ffd700] p-6 rounded-b-xl relative group hover:bg-[#201c3d] transition-colors shadow-lg">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a163a] p-2 rounded-full border border-[#ffd700] group-hover:scale-110 transition-transform">
                          <Feather className="w-6 h-6 text-[#ffd700]" />
                      </div>
                      <div className="mt-6 text-center">
                          <h3 className="text-xl text-[#f0e6d2] font-bold mb-1 font-heading">Rig Veda</h3>
                          <p className="text-[#8b7355] text-[10px] uppercase tracking-widest font-bold mb-4">The Book of Mantra</p>
                          <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#ffd700]/50 to-transparent mx-auto mb-4"></div>
                          <p className="text-[#c9b896] text-sm italic mb-4">"The Science of the Cosmos"</p>
                          <ul className="text-left text-xs text-[#d4af37] space-y-2 bg-[#000]/20 p-4 rounded-lg">
                             <li className="flex gap-2"><span className="text-[#ffd700]">❖</span> Astronomy & Time</li>
                             <li className="flex gap-2"><span className="text-[#ffd700]">❖</span> Origin of Universe</li>
                             <li className="flex gap-2"><span className="text-[#ffd700]">❖</span> Nature of Reality</li>
                          </ul>
                      </div>
                  </div>

                  {/* Yajur Veda */}
                  <div className="bg-[#1a163a] border-t-4 border-[#ff8c00] p-6 rounded-b-xl relative group hover:bg-[#201c3d] transition-colors shadow-lg">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a163a] p-2 rounded-full border border-[#ff8c00] group-hover:scale-110 transition-transform">
                          <Triangle className="w-6 h-6 text-[#ff8c00]" />
                      </div>
                      <div className="mt-6 text-center">
                          <h3 className="text-xl text-[#f0e6d2] font-bold mb-1 font-heading">Yajur Veda</h3>
                          <p className="text-[#8b7355] text-[10px] uppercase tracking-widest font-bold mb-4">The Book of Ritual</p>
                          <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#ff8c00]/50 to-transparent mx-auto mb-4"></div>
                          <p className="text-[#c9b896] text-sm italic mb-4">"The Science of Action"</p>
                          <ul className="text-left text-xs text-[#d4af37] space-y-2 bg-[#000]/20 p-4 rounded-lg">
                             <li className="flex gap-2"><span className="text-[#ff8c00]">❖</span> Sacred Geometry</li>
                             <li className="flex gap-2"><span className="text-[#ff8c00]">❖</span> Architecture (Vastu)</li>
                             <li className="flex gap-2"><span className="text-[#ff8c00]">❖</span> Procedural Logic</li>
                          </ul>
                      </div>
                  </div>

                  {/* Sama Veda */}
                  <div className="bg-[#1a163a] border-t-4 border-[#dda0dd] p-6 rounded-b-xl relative group hover:bg-[#201c3d] transition-colors shadow-lg">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a163a] p-2 rounded-full border border-[#dda0dd] group-hover:scale-110 transition-transform">
                          <Music className="w-6 h-6 text-[#dda0dd]" />
                      </div>
                      <div className="mt-6 text-center">
                          <h3 className="text-xl text-[#f0e6d2] font-bold mb-1 font-heading">Sama Veda</h3>
                          <p className="text-[#8b7355] text-[10px] uppercase tracking-widest font-bold mb-4">The Book of Song</p>
                          <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#dda0dd]/50 to-transparent mx-auto mb-4"></div>
                          <p className="text-[#c9b896] text-sm italic mb-4">"The Science of Vibration"</p>
                          <ul className="text-left text-xs text-[#d4af37] space-y-2 bg-[#000]/20 p-4 rounded-lg">
                             <li className="flex gap-2"><span className="text-[#dda0dd]">❖</span> Acoustics & Sound</li>
                             <li className="flex gap-2"><span className="text-[#dda0dd]">❖</span> Psychology of Music</li>
                             <li className="flex gap-2"><span className="text-[#dda0dd]">❖</span> Resonance Physics</li>
                          </ul>
                      </div>
                  </div>

                  {/* Atharva Veda */}
                  <div className="bg-[#1a163a] border-t-4 border-[#20b2aa] p-6 rounded-b-xl relative group hover:bg-[#201c3d] transition-colors shadow-lg">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a163a] p-2 rounded-full border border-[#20b2aa] group-hover:scale-110 transition-transform">
                          <FlaskConical className="w-6 h-6 text-[#20b2aa]" />
                      </div>
                      <div className="mt-6 text-center">
                          <h3 className="text-xl text-[#f0e6d2] font-bold mb-1 font-heading">Atharva Veda</h3>
                          <p className="text-[#8b7355] text-[10px] uppercase tracking-widest font-bold mb-4">The Book of Spell</p>
                          <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#20b2aa]/50 to-transparent mx-auto mb-4"></div>
                          <p className="text-[#c9b896] text-sm italic mb-4">"The Applied Sciences"</p>
                          <ul className="text-left text-xs text-[#d4af37] space-y-2 bg-[#000]/20 p-4 rounded-lg">
                             <li className="flex gap-2"><span className="text-[#20b2aa]">❖</span> Medicine (Ayurveda)</li>
                             <li className="flex gap-2"><span className="text-[#20b2aa]">❖</span> Sociology & Statecraft</li>
                             <li className="flex gap-2"><span className="text-[#20b2aa]">❖</span> Engineering</li>
                          </ul>
                      </div>
                  </div>

              </div>
          </div>
        </section>

        {/* Scholars Section - Redesigned (Text Only, No Images) */}
        <section className="mb-32">
          <h2 className="text-4xl text-[#ffd700] text-center mb-16 relative font-heading">
             The Forgotten Architects of Wisdom
            <span className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent"></span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {SCHOLARS.map((scholar, index) => (
                <div key={index} className="bg-gradient-to-br from-[#1a163a] to-[#2a245a] border-l-4 border-[#ffd700] rounded-r-xl p-8 hover:shadow-[0_0_30px_rgba(255,215,0,0.15)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                         <Sparkles className="w-16 h-16 text-[#ffd700]" />
                    </div>
                    
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl text-[#ffd700] font-heading font-bold">{scholar.name}</h3>
                        <span className="bg-[#ffd700]/10 text-[#ffd700] text-xs font-bold px-3 py-1 rounded-full border border-[#ffd700]/20">
                           {scholar.period}
                        </span>
                    </div>
                    
                    <p className="text-[#8b7355] text-xs uppercase tracking-widest font-bold mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#ffd700] rounded-full"></span>
                        {scholar.field}
                    </p>
                    
                    <p className="text-[#d4af37] text-sm leading-relaxed font-serif">
                        "{scholar.contribution}"
                    </p>
                </div>
             ))}
          </div>
        </section>

        {/* New Structural Summary Section */}
        <section className="mb-24 max-w-5xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl text-[#ffd700] font-heading mb-4">Structure of the Vedic Corpus</h2>
                <div className="w-16 h-1 bg-[#ffd700]/50 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {/* Rig Stats */}
                <div className="bg-[#1a163a]/50 border border-[#ffd700]/20 p-4 rounded-xl text-center hover:bg-[#1a163a] transition-colors">
                    <h3 className="text-[#ffd700] font-bold text-lg mb-1">Rig Veda</h3>
                    <p className="text-[#c9b896] text-xs">10 Mandalas</p>
                    <p className="text-[#f0e6d2] font-heading text-xl my-2">1,028</p>
                    <p className="text-[#8b7355] text-xs uppercase tracking-wider">Hymns (Suktas)</p>
                </div>
                {/* Sama Stats */}
                <div className="bg-[#1a163a]/50 border border-[#dda0dd]/20 p-4 rounded-xl text-center hover:bg-[#1a163a] transition-colors">
                    <h3 className="text-[#dda0dd] font-bold text-lg mb-1">Sama Veda</h3>
                    <p className="text-[#c9b896] text-xs">Song Book</p>
                    <p className="text-[#f0e6d2] font-heading text-xl my-2">1,875</p>
                    <p className="text-[#8b7355] text-xs uppercase tracking-wider">Melodic Verses</p>
                </div>
                {/* Yajur Stats */}
                <div className="bg-[#1a163a]/50 border border-[#ff8c00]/20 p-4 rounded-xl text-center hover:bg-[#1a163a] transition-colors">
                    <h3 className="text-[#ff8c00] font-bold text-lg mb-1">Yajur Veda</h3>
                    <p className="text-[#c9b896] text-xs">White & Black</p>
                    <p className="text-[#f0e6d2] font-heading text-xl my-2">1,975</p>
                    <p className="text-[#8b7355] text-xs uppercase tracking-wider">Ritual Verses</p>
                </div>
                {/* Atharva Stats */}
                <div className="bg-[#1a163a]/50 border border-[#20b2aa]/20 p-4 rounded-xl text-center hover:bg-[#1a163a] transition-colors">
                    <h3 className="text-[#20b2aa] font-bold text-lg mb-1">Atharva Veda</h3>
                    <p className="text-[#c9b896] text-xs">20 Kandas</p>
                    <p className="text-[#f0e6d2] font-heading text-xl my-2">5,987</p>
                    <p className="text-[#8b7355] text-xs uppercase tracking-wider">Mantras</p>
                </div>
            </div>

            <div className="bg-gradient-to-r from-[#ffd700]/10 via-[#0f0c29] to-[#ffd700]/10 p-8 rounded-2xl border-y border-[#ffd700]/30 text-center relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0f0c29] px-4 text-[#ffd700]">
                    <BookOpen className="w-6 h-6" />
                </div>
                <p className="text-[#f0e6d2] text-lg font-serif italic leading-relaxed">
                    "We are now about to enter the sacred library. The following sections explore specific, essential hymns selected to demonstrate the sheer depth of observation possessed by the ancient seers. Without the aid of modern telescopes or microscopes, these Rishis used the 'Inner Eye' of logic and meditation to intuit truths about the cosmos, mathematics, and biology that modern science would only confirm thousands of years later."
                </p>
            </div>
        </section>

        {/* Dynamic Sloka Library */}
        <div id="library">
           {Object.keys(topicConfig).map((catKey) => {
              const category = catKey as TopicCategory;
              const slokas = STATIC_SLOKAS.filter(s => s.category === category);
              const config = topicConfig[category];
              
              if (slokas.length === 0) return null;

              return (
                <section key={category} className="mb-24">
                   <div className="flex items-center gap-4 mb-10 border-b border-[#ffd700]/20 pb-4">
                      <div className="p-3 bg-[#ffd700]/10 rounded-full">
                         <config.icon className="w-8 h-8 text-[#ffd700]" />
                      </div>
                      <h2 className="text-3xl text-[#f0e6d2] font-heading">{config.title}</h2>
                   </div>
                   
                   <div className="grid md:grid-cols-2 gap-8">
                      {slokas.map((sloka, idx) => (
                         <SlokaCard key={idx} sloka={sloka} index={idx} />
                      ))}
                   </div>
                </section>
              );
           })}
        </div>

        {/* CTA */}
        <div className="text-center py-16 bg-gradient-to-r from-[#ffd700]/10 to-[#ff8c00]/5 rounded-3xl border border-[#ffd700]/20 mb-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent"></div>
            <h2 className="text-3xl text-[#ffd700] mb-4 font-heading">Embark on the Path of Wisdom</h2>
            <p className="text-[#d4af37] mb-8 max-w-2xl mx-auto">Explore the deep connections between ancient insight and modern scientific discovery through our interactive guide.</p>
            <button 
              onClick={() => setShowChat(true)}
              className="inline-block px-12 py-4 bg-gradient-to-r from-[#ffd700] to-[#ff8c00] text-[#0f0c29] rounded-full font-bold text-lg hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,215,0,0.3)] transition-all shadow-[0_10px_30px_rgba(255,215,0,0.2)]"
            >
               Consult the Vedic Archive
            </button>
        </div>

      </div>

      {/* Footer */}
      <footer className="text-center py-8 bg-[#000000]/30 text-[#8b7355] border-t border-[#302b63]">
        <p className="mb-2 text-lg font-heading text-[#ffd700]">Veda Vijnana</p>
        <p className="text-sm">Bridging Ancient Wisdom and Modern Science</p>
      </footer>

      {/* Floating Chat Button */}
      {!showChat && (
        <button 
          onClick={() => setShowChat(true)}
          className="fixed bottom-8 right-8 z-40 p-4 bg-[#ffd700] text-[#0f0c29] rounded-full shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:scale-110 transition-transform animate-pulse"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      )}

      {showChat && <ChatInterface onClose={() => setShowChat(false)} />}
    </div>
  );
};

export default App;
