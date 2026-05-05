import { useEffect } from 'react';
import useStore from './store/useStore';
import LandingPage from './components/LandingPage';
import SelectionPage from './components/SelectionPage';
import TrialInterface from './components/TrialInterface';
import VerdictPage from './components/VerdictPage';

function App() {
  const currentView = useStore((state) => state.currentView);

  return (
    <div className="w-full min-h-screen bg-[var(--color-beige-100)] text-[var(--color-navy-900)] overflow-x-hidden relative font-sans">
      {currentView === 'landing' && <LandingPage />}
      {currentView === 'selection' && <SelectionPage />}
      {currentView === 'trial' && <TrialInterface />}
      {currentView === 'verdict' && <VerdictPage />}
    </div>
  );
}

export default App;
