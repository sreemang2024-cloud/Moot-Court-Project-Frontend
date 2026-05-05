import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import useStore from '../store/useStore';
import { Gavel, Award, Home, RotateCcw } from 'lucide-react';

const VerdictPage = () => {
  const setCurrentView = useStore((state) => state.setCurrentView);
  const selectedCase = useStore((state) => state.selectedCase);
  const selectedSide = useStore((state) => state.selectedSide);
  
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const verdictBoxRef = useRef(null);
  const scoreRef = useRef(null);
  const actionsRef = useRef(null);

  // Mock verdict data
  const verdictData = {
    winner: 'petitioner',
    score: 85,
    feedback: "The court finds that the petitioner has successfully established the burden of proof regarding liability. The arguments presented were legally sound and addressed the core precedents effectively. The defense failed to provide sufficient mitigating circumstances.",
  };

  const isWinner = verdictData.winner === selectedSide;

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' }
    )
    .fromTo(titleRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'back.out(1.5)' }
    )
    .fromTo(verdictBoxRef.current,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'power3.out' },
      "-=0.5"
    )
    .fromTo(scoreRef.current,
      { scale: 0, rotation: -45 },
      { scale: 1, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.5)' },
      "-=0.5"
    )
    .fromTo(actionsRef.current.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
      "-=0.5"
    );
  }, []);

  const handleRestart = () => {
    // Reset state here if needed
    setCurrentView('landing');
  };

  return (
    <div ref={containerRef} className="min-h-screen w-full bg-[var(--color-navy-900)] text-[var(--color-beige-100)] flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative z-10 max-w-5xl mx-auto w-full">
        
        <div ref={titleRef} className="flex flex-col items-center mb-12">
          <Gavel className="w-16 h-16 text-[var(--color-judge)] mb-4" />
          <h1 className="text-5xl md:text-7xl font-serif text-center uppercase tracking-widest text-[var(--color-judge)]">
            Final Verdict
          </h1>
          <p className="mt-4 text-xl opacity-60 font-serif">In the matter of {selectedCase?.title || 'State vs. Cyberdyne'}</p>
        </div>

        <div ref={verdictBoxRef} className={`w-full p-8 md:p-12 rounded-2xl border-2 ${isWinner ? 'border-[var(--color-petitioner)]/50 bg-[var(--color-petitioner)]/10' : 'border-[var(--color-respondent)]/50 bg-[var(--color-respondent)]/10'} backdrop-blur-sm relative overflow-hidden`}>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div ref={scoreRef} className={`w-40 h-40 shrink-0 rounded-full flex flex-col items-center justify-center border-4 ${isWinner ? 'border-[var(--color-petitioner)] text-[var(--color-petitioner)]' : 'border-[var(--color-respondent)] text-[var(--color-respondent)]'} bg-[var(--color-navy-800)] shadow-2xl`}>
              <span className="text-5xl font-serif font-bold">{verdictData.score}</span>
              <span className="text-xs uppercase tracking-widest mt-1">Score</span>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-serif mb-4 flex items-center justify-center md:justify-start">
                {isWinner ? (
                  <><Award className="w-8 h-8 mr-3 text-[var(--color-petitioner)]" /> Victory for the {selectedSide}</>
                ) : (
                  <><Gavel className="w-8 h-8 mr-3 text-[var(--color-respondent)]" /> Judgment against the {selectedSide}</>
                )}
              </h2>
              
              <div className="w-full h-px bg-white/20 my-6"></div>
              
              <h3 className="text-lg uppercase tracking-wider text-[var(--color-judge)] mb-3">Judicial Feedback</h3>
              <p className="text-xl leading-relaxed font-serif text-white/90">
                "{verdictData.feedback}"
              </p>
            </div>
          </div>
        </div>

        <div ref={actionsRef} className="mt-12 flex space-x-6">
          <button 
            onClick={() => setCurrentView('trial')}
            className="flex items-center px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="w-5 h-5 mr-2" /> Review Trial
          </button>
          <button 
            onClick={handleRestart}
            className="flex items-center px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-[var(--color-beige-200)] transition-colors"
          >
            <Home className="w-5 h-5 mr-2" /> Return Home
          </button>
        </div>

      </div>
    </div>
  );
};

export default VerdictPage;
