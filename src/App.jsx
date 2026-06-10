import { useState } from 'react';
import { AppShell } from './components/layout/AppShell.jsx';
import { Dashboard } from './features/dashboard/Dashboard.jsx';
import { DynamicAILab } from './features/lab/DynamicAILab.jsx';
import { LandingPage } from './features/landing/LandingPage.jsx';

export default function App() {
  const [activeView, setActiveView] = useState('landing');

  return (
    <AppShell activeView={activeView} onViewChange={setActiveView}>
      {activeView === 'landing' ? <LandingPage onStart={() => setActiveView('dashboard')} /> : null}
      {activeView === 'dashboard' ? <Dashboard /> : null}
      {activeView === 'lab' ? <DynamicAILab /> : null}
    </AppShell>
  );
}
