import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import useRunwayCalculator from './hooks/useRunwayCalculator';
import useClaudeAdvisor from './hooks/useClaudeAdvisor';
import Onboarding from './components/Onboarding';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import MainPanel from './components/layout/MainPanel';
import RightPanel from './components/layout/RightPanel';
import SettingsPanel from './components/settings/SettingsPanel';
import ShareCard from './components/export/ShareCard';
import Index from './pages/Index';

function Dashboard() {
  const state = useRunwayCalculator();
  const advisor = useClaudeAdvisor();
  
  const [showSettings, setShowSettings] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [mobileView, setMobileView] = useState('dashboard'); // 'dashboard', 'inputs', 'advisor'
  const [hasData, setHasData] = useState(() => {
    return !!localStorage.getItem('runway_cash');
  });

  const handleOnboardingComplete = ({ cash, burn }) => {
    state.setCash(cash);
    
    // Update default 'Misc' category or add one to set the initial burn
    const newCategories = [...state.burnCategories];
    const miscIdx = newCategories.findIndex(c => c.name.toLowerCase() === 'misc');
    if (miscIdx >= 0) {
      newCategories[miscIdx] = { ...newCategories[miscIdx], amount: burn };
    } else {
      newCategories.push({ id: 'init', name: 'Initial Burn', amount: burn });
    }
    state.setBurnCategories(newCategories);
    
    setHasData(true);
  };

  if (!hasData) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div 
      className="h-screen flex flex-col overflow-hidden text-[var(--text-primary)]"
      style={{
        backgroundColor: 'var(--bg-base)',
        backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }}
    >
      <Header 
        onExport={() => setShowShare(true)} 
        onShare={() => setShowShare(true)} 
        onSettings={() => setShowSettings(true)}
        mobileView={mobileView}
        setMobileView={setMobileView}
      />
      
      {/* Desktop Layout: 3 columns. Mobile: Single column with view switching */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* Sidebar - Always rendered, CSS handles visibility */}
        <Sidebar state={state} mobileView={mobileView} />
        
        {/* MainPanel - Always rendered, CSS handles visibility */}
        <MainPanel state={state} mobileView={mobileView} />
        
        {/* RightPanel - Always rendered, CSS handles visibility */}
        <RightPanel state={state} advisor={advisor} mobileView={mobileView} />
      </div>

      {showSettings && (
        <SettingsPanel state={state} onClose={() => setShowSettings(false)} setHasData={setHasData} />
      )}
      
      {showShare && (
        <ShareCard state={state} onClose={() => setShowShare(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/app" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
