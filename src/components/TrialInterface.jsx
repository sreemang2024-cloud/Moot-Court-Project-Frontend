import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import useStore from '../store/useStore';
import { ChevronLeft, ChevronRight, Send, Scale, User, Bot, Loader2 } from 'lucide-react';
import axios from 'axios';

const TrialInterface = () => {
  const { 
    selectedCase, 
    selectedSide, 
    conversation, 
    addMessage, 
    currentTurnIndex, 
    setCurrentTurnIndex,
    isWaiting,
    setIsWaiting,
    setCurrentView
  } = useStore();
  
  const [inputText, setInputText] = useState('');
  const panelsRef = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    // Initial entry animation
    gsap.fromTo(containerRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
    );
  }, []);

  useEffect(() => {
    // Animate panels based on current index
    panelsRef.current.forEach((panel, index) => {
      if (!panel) return;
      
      if (index === currentTurnIndex) {
        gsap.to(panel, { x: '0%', opacity: 1, scale: 1, zIndex: 10, duration: 0.8, ease: 'power3.inOut' });
      } else if (index < currentTurnIndex) {
        // Slide left
        gsap.to(panel, { x: '-100%', opacity: 0, scale: 0.9, zIndex: 0, duration: 0.8, ease: 'power3.inOut' });
      } else {
        // Slide right
        gsap.to(panel, { x: '100%', opacity: 0, scale: 0.9, zIndex: 0, duration: 0.8, ease: 'power3.inOut' });
      }
    });
  }, [currentTurnIndex, conversation.length]);

  const handleNext = () => {
    if (currentTurnIndex < conversation.length - 1) {
      setCurrentTurnIndex(currentTurnIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentTurnIndex > 0) {
      setCurrentTurnIndex(currentTurnIndex - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isWaiting) return;

    const userMessage = {
      id: conversation.length,
      speaker: 'user',
      text: inputText
    };
    
    addMessage(userMessage);
    setInputText('');
    setCurrentTurnIndex(conversation.length); // length will be new index
    
    // simulate async request
    setIsWaiting(true);

    /* 
    // REAL API INTEGRATION
    import { apiService } from '../services/api';
    try {
      const { oppositionResponse, judgeResponse } = await apiService.sendMessage(
        sessionId, 
        conversation, 
        inputText
      );
      
      addMessage(oppositionResponse);
      setCurrentTurnIndex(prev => prev + 1);
      
      // Assuming judge responds after opposition
      setTimeout(() => {
        addMessage(judgeResponse);
        setCurrentTurnIndex(prev => prev + 1);
        setIsWaiting(false);
      }, 1000);

    } catch (error) {
      console.error(error);
      setIsWaiting(false);
    }
    */
    
    // --- MOCK LOGIC FOR UI DEMONSTRATION ---
    setTimeout(() => {
      const oppositionMessage = {
        id: conversation.length + 1,
        speaker: 'opposition',
        text: 'Objection! The argument presented fails to address the precedent set in previous rulings. We maintain that the core principles were adhered to.'
      };
      
      addMessage(oppositionMessage);
      setCurrentTurnIndex(conversation.length + 1);
      
      setTimeout(() => {
        const judgeMessage = {
          id: conversation.length + 2,
          speaker: 'judge',
          text: 'The objection is noted. However, the plaintiff has raised a valid point regarding liability. Let us proceed to the next phase of evidence.'
        };
        addMessage(judgeMessage);
        setIsWaiting(false);
        setCurrentTurnIndex(conversation.length + 2);
      }, 1500);
      
    }, 2000);
    // --- END MOCK LOGIC ---
  };

  const getSpeakerStyle = (speaker) => {
    switch(speaker) {
      case 'user':
        return {
          bg: 'bg-[var(--color-navy-800)]',
          border: selectedSide === 'petitioner' ? 'border-[var(--color-petitioner)]' : 'border-[var(--color-respondent)]',
          icon: <User className="w-8 h-8" />,
          color: selectedSide === 'petitioner' ? 'text-[var(--color-petitioner)]' : 'text-[var(--color-respondent)]',
          title: 'You',
          align: 'items-start text-left'
        };
      case 'opposition':
        return {
          bg: 'bg-black/40',
          border: selectedSide === 'petitioner' ? 'border-[var(--color-respondent)]' : 'border-[var(--color-petitioner)]',
          icon: <Bot className="w-8 h-8" />,
          color: selectedSide === 'petitioner' ? 'text-[var(--color-respondent)]' : 'text-[var(--color-petitioner)]',
          title: 'Opposition AI',
          align: 'items-end text-right'
        };
      case 'judge':
      default:
        return {
          bg: 'bg-[var(--color-navy-900)]',
          border: 'border-[var(--color-judge)]',
          icon: <Scale className="w-10 h-10" />,
          color: 'text-[var(--color-judge)]',
          title: 'The Honorable AI Judge',
          align: 'items-center text-center'
        };
    }
  };

  return (
    <div ref={containerRef} className="h-screen w-full flex flex-col relative overflow-hidden text-[var(--color-beige-100)]">
      {/* Background (Dramatic Lady Justice) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2092&auto=format&fit=crop')", // fallback URL
          filter: 'brightness(0.15) contrast(1.2)'
        }}
      ></div>

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between p-6 border-b border-white/10 bg-black/30 backdrop-blur-md">
        <div className="flex items-center">
          <button 
            onClick={() => setCurrentView('selection')}
            className="p-2 mr-4 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="font-serif text-xl">{selectedCase?.title || 'Case Trial'}</h2>
            <p className="text-xs text-white/50 uppercase tracking-widest">{selectedSide}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={handlePrev}
            disabled={currentTurnIndex === 0}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-mono text-sm opacity-60">
            {currentTurnIndex + 1} / {conversation.length}
          </span>
          <button 
            onClick={handleNext}
            disabled={currentTurnIndex === conversation.length - 1}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 disabled:opacity-30 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => setCurrentView('verdict')}
            className="ml-4 px-4 py-2 bg-[var(--color-judge)]/20 text-[var(--color-judge)] border border-[var(--color-judge)]/50 rounded hover:bg-[var(--color-judge)]/30 font-serif text-sm transition-colors"
          >
            Conclude Trial
          </button>
        </div>
      </header>

      {/* Main Sticky Area */}
      <main className="relative flex-1 z-10 flex items-center justify-center p-6 overflow-hidden perspective-[1000px]">
        {conversation.map((msg, index) => {
          const style = getSpeakerStyle(msg.speaker);
          return (
            <div 
              key={msg.id}
              ref={el => panelsRef.current[index] = el}
              className={`absolute w-full max-w-4xl p-8 md:p-12 rounded-2xl border ${style.border} ${style.bg} backdrop-blur-xl shadow-2xl flex flex-col ${style.align} transform-gpu`}
              style={{ x: index > currentTurnIndex ? '100%' : index < currentTurnIndex ? '-100%' : '0%' }}
            >
              <div className={`mb-6 p-4 rounded-full bg-white/5 ${style.color}`}>
                {style.icon}
              </div>
              <h3 className={`font-serif text-xl mb-4 ${style.color}`}>{style.title}</h3>
              <p className="text-lg md:text-2xl leading-relaxed text-white/90 font-serif whitespace-pre-wrap">
                "{msg.text}"
              </p>
            </div>
          );
        })}

        {isWaiting && currentTurnIndex === conversation.length - 1 && (
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-3 bg-black/60 px-6 py-3 rounded-full border border-white/10 backdrop-blur-md">
            <Loader2 className="w-5 h-5 animate-spin text-[var(--color-judge)]" />
            <span className="text-sm font-medium tracking-wide">Court is processing arguments...</span>
          </div>
        )}
      </main>

      {/* Footer / Input */}
      <footer className="relative z-20 p-6 bg-gradient-to-t from-black to-transparent">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isWaiting || currentTurnIndex !== conversation.length - 1}
            placeholder={isWaiting ? "Please wait for your turn..." : "State your argument, Counselor..."}
            className="w-full bg-black/50 border border-white/20 rounded-xl py-4 pl-6 pr-16 text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-beige-900)] resize-none h-24 backdrop-blur-md disabled:opacity-50 font-serif text-lg"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <button 
            type="submit"
            disabled={!inputText.trim() || isWaiting || currentTurnIndex !== conversation.length - 1}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white text-black rounded-lg hover:bg-[var(--color-beige-200)] disabled:opacity-30 disabled:bg-white/20 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </footer>
    </div>
  );
};

export default TrialInterface;
