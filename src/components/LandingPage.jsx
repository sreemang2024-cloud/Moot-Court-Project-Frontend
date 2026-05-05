import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useStore from '../store/useStore';
import { ArrowRight, Scale, BookOpen, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LandingPage = () => {
  const setCurrentView = useStore((state) => state.setCurrentView);
  
  const heroRef = useRef(null);
  const lawRef = useRef(null);
  const yerRef = useRef(null);
  const justiceRef = useRef(null);
  const ctaRef = useRef(null);
  
  const scrollSectionRef = useRef(null);
  const scalesRef = useRef(null);
  const courtRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Hero Animations
    const tl = gsap.timeline();
    
    tl.fromTo(lawRef.current, 
      { x: '-100%', opacity: 0 },
      { x: '0%', opacity: 1, duration: 1.5, ease: 'power4.out' }
    )
    .fromTo(yerRef.current,
      { x: '100%', opacity: 0 },
      { x: '0%', opacity: 1, duration: 1.5, ease: 'power4.out' },
      "-=1.2"
    )
    .fromTo(justiceRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' },
      "-=1"
    )
    .fromTo(ctaRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      "-=0.5"
    );

    // Scroll Section Parallax & Viewport Animations
    gsap.fromTo(scalesRef.current,
      { y: '0%' },
      {
        y: '20%',
        ease: 'none',
        scrollTrigger: {
          trigger: scrollSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );
    
    gsap.fromTo(courtRef.current,
      { y: '0%' },
      {
        y: '40%', // moves faster
        ease: 'none',
        scrollTrigger: {
          trigger: scrollSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );

    gsap.fromTo(textRef.current.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="w-full bg-[var(--color-beige-100)]">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Lady Justice Background / Figure */}
        <div ref={justiceRef} className="absolute inset-0 flex items-center justify-center opacity-0 z-0">
          {/* Using a placeholder for Lady Justice integrating into the beige background */}
          <div className="w-full h-full max-w-3xl mx-auto bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589994965851-a8f479c573a9?q=80&w=2070&auto=format&fit=crop')", opacity: 0.15, mixBlendMode: 'multiply' }}></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex items-baseline justify-center mb-12">
            <h1 ref={lawRef} className="text-8xl md:text-[12rem] text-[var(--color-respondent)] font-script opacity-0 -mr-4 md:-mr-8 translate-y-4">
              law
            </h1>
            <h1 ref={yerRef} className="text-7xl md:text-[10rem] text-[var(--color-respondent)] font-serif font-bold tracking-tighter opacity-0">
              YER
            </h1>
          </div>
          
          <div ref={ctaRef} className="opacity-0 flex flex-col items-center">
            <p className="text-lg md:text-xl font-serif italic text-[var(--color-navy-800)] mb-8 max-w-lg text-center px-4">
              "Written laws are like spiders' webs; they will catch, it is true, the weak and poor, but would be torn in pieces by the rich and powerful."
            </p>
            <button 
              onClick={() => setCurrentView('selection')}
              className="group relative px-8 py-4 bg-[var(--color-navy-900)] text-[var(--color-beige-100)] rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative flex items-center font-semibold tracking-wide">
                Start Case <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Scroll Section - Features / Case Introduction */}
      <section ref={scrollSectionRef} className="relative min-h-screen w-full bg-[var(--color-navy-900)] text-[var(--color-beige-100)] overflow-hidden py-24 px-8">
        {/* Parallax Background Images (Court & Scales concept) */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div ref={courtRef} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589391886645-d51941baf7fb?q=80&w=2070&auto=format&fit=crop')" }}></div>
          <div ref={scalesRef} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2092&auto=format&fit=crop')", mixBlendMode: 'overlay' }}></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
          <div ref={textRef} className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 mt-24">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[var(--color-respondent)]/20 flex items-center justify-center mb-6">
                <BookOpen className="w-8 h-8 text-[var(--color-respondent)]" />
              </div>
              <h3 className="text-2xl font-serif mb-4">Real Legal Cases</h3>
              <p className="text-white/70">Analyze and participate in simulated environments based on meticulously documented historical and contemporary legal battles.</p>
            </div>
            
            <div className="flex flex-col items-center text-center mt-12 md:mt-0">
              <div className="w-16 h-16 rounded-full bg-[var(--color-judge)]/20 flex items-center justify-center mb-6">
                <Scale className="w-8 h-8 text-[var(--color-judge)]" />
              </div>
              <h3 className="text-2xl font-serif mb-4">AI Adjudication</h3>
              <p className="text-white/70">Present your arguments before an advanced AI Judge trained on vast legal corpora to provide objective rulings.</p>
            </div>
            
            <div className="flex flex-col items-center text-center mt-12 md:mt-0">
              <div className="w-16 h-16 rounded-full bg-[var(--color-petitioner)]/20 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-[var(--color-petitioner)]" />
              </div>
              <h3 className="text-2xl font-serif mb-4">Turn-Based Trial</h3>
              <p className="text-white/70">Engage in a dynamic, stateful trial simulation where your strategic decisions directly influence the opposition and the final verdict.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
