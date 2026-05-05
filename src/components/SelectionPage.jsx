import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import useStore from '../store/useStore';
import { ChevronLeft, Scale, FileText } from 'lucide-react';

const cases = [
  {
    id: 1,
    title: "State vs. Cyberdyne Systems",
    description: "A landmark case regarding AI liability in autonomous vehicle accidents.",
    year: "2024"
  },
  {
    id: 2,
    title: "DOE v. NexaCorp",
    description: "Class action lawsuit concerning unauthorized biometric data harvesting.",
    year: "2025"
  }
];

const SelectionPage = () => {
  const setCurrentView = useStore((state) => state.setCurrentView);
  const setSelectedCase = useStore((state) => state.setSelectedCase);
  const setSelectedSide = useStore((state) => state.setSelectedSide);
  
  const [activeCase, setActiveCase] = useState(null);
  
  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const petitionerBtnRef = useRef(null);
  const respondentBtnRef = useRef(null);

  useEffect(() => {
    // Initial entry animation
    gsap.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power2.out' }
    );
  }, []);

  const handleCaseSelect = (c) => {
    setActiveCase(c);
    setSelectedCase(c);
    
    // Animate side selection panels in
    gsap.fromTo([leftPanelRef.current, rightPanelRef.current],
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.7)' }
    );
  };

  const handleSideSelect = (side) => {
    setSelectedSide(side);
    
    // Exit animation
    const tl = gsap.timeline({
      onComplete: () => setCurrentView('trial')
    });
    
    tl.to(leftPanelRef.current, { x: '-100%', duration: 0.8, ease: 'power4.inOut' }, 0)
      .to(rightPanelRef.current, { x: '100%', duration: 0.8, ease: 'power4.inOut' }, 0)
      .to(containerRef.current, { opacity: 0, duration: 0.4 }, "-=0.4");
  };

  return (
    <div ref={containerRef} className="min-h-screen w-full bg-[var(--color-navy-900)] text-[var(--color-beige-100)] flex flex-col p-8 md:p-16">
      <button 
        onClick={() => setCurrentView('landing')}
        className="self-start flex items-center text-white/60 hover:text-white transition-colors mb-12"
      >
        <ChevronLeft className="w-5 h-5 mr-1" /> Back
      </button>

      {!activeCase ? (
        <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-6xl font-serif mb-12 text-center">Select a Docket</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            {cases.map((c) => (
              <div 
                key={c.id}
                onClick={() => handleCaseSelect(c)}
                className="group relative p-8 border border-white/10 rounded-xl bg-white/5 cursor-pointer overflow-hidden transition-all duration-500 hover:border-white/30 hover:bg-white/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="flex justify-between items-start mb-4">
                  <FileText className="w-8 h-8 text-[var(--color-beige-900)]" />
                  <span className="text-sm font-medium px-3 py-1 bg-white/10 rounded-full">{c.year}</span>
                </div>
                <h3 className="text-2xl font-serif mb-3 relative z-10">{c.title}</h3>
                <p className="text-white/60 relative z-10 leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col w-full h-full justify-center">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif mb-2">{activeCase.title}</h2>
            <p className="text-white/50">Choose your representation</p>
          </div>
          
          <div className="flex flex-col md:flex-row w-full h-[60vh] rounded-2xl overflow-hidden shadow-2xl relative">
            {/* Petitioner Side */}
            <div 
              ref={leftPanelRef}
              onClick={() => handleSideSelect('petitioner')}
              className="flex-1 group cursor-pointer relative flex flex-col items-center justify-center p-8 border-b md:border-b-0 md:border-r border-white/10 bg-gradient-to-br from-[var(--color-navy-800)] to-blue-950 hover:bg-blue-900 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-[var(--color-petitioner)] mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              <Scale className="w-16 h-16 text-[var(--color-petitioner)] mb-6 transform group-hover:scale-110 transition-transform duration-500" />
              <h3 ref={petitionerBtnRef} className="text-4xl font-serif mb-4 group-hover:text-[var(--color-petitioner)] transition-colors">Petitioner</h3>
              <p className="text-white/60 text-center max-w-sm">Argue on behalf of the plaintiff. Initiate the case and set the legal narrative.</p>
            </div>

            {/* Respondent Side */}
            <div 
              ref={rightPanelRef}
              onClick={() => handleSideSelect('respondent')}
              className="flex-1 group cursor-pointer relative flex flex-col items-center justify-center p-8 bg-gradient-to-bl from-[var(--color-navy-800)] to-red-950 hover:bg-red-900 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-[var(--color-respondent)] mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              <Scale className="w-16 h-16 text-[var(--color-respondent)] mb-6 transform group-hover:scale-110 transition-transform duration-500" />
              <h3 ref={respondentBtnRef} className="text-4xl font-serif mb-4 group-hover:text-[var(--color-respondent)] transition-colors">Respondent</h3>
              <p className="text-white/60 text-center max-w-sm">Defend against the claims. Dismantle the opposition's arguments.</p>
            </div>
            
            {/* Center Divider */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[var(--color-navy-900)] rounded-full border border-white/20 flex items-center justify-center z-10 font-serif italic pointer-events-none hidden md:flex">
              VS
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectionPage;
