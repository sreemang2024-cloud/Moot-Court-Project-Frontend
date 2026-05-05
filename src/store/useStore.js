import { create } from 'zustand';

const useStore = create((set) => ({
  currentView: 'landing', // 'landing', 'selection', 'trial', 'verdict'
  setCurrentView: (view) => set({ currentView: view }),
  
  selectedCase: null,
  setSelectedCase: (caseItem) => set({ selectedCase: caseItem }),
  
  selectedSide: null, // 'petitioner' or 'respondent'
  setSelectedSide: (side) => set({ selectedSide: side }),
  
  // Trial State
  sessionId: null,
  setSessionId: (id) => set({ sessionId: id }),
  
  conversation: [
    {
      id: 0,
      speaker: 'judge', // 'judge', 'user', 'opposition'
      text: 'The court is now in session. We are hearing the case presented today. Petitioner, you may begin your opening statement.',
    }
  ],
  addMessage: (message) => set((state) => ({ conversation: [...state.conversation, message] })),
  
  currentTurnIndex: 0,
  setCurrentTurnIndex: (index) => set({ currentTurnIndex: index }),
  
  isWaiting: false,
  setIsWaiting: (waiting) => set({ isWaiting: waiting }),
  
  verdict: null,
  setVerdict: (verdict) => set({ verdict }),
}));

export default useStore;
