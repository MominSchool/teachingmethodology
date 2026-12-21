import React, { useState, useEffect } from 'react';
import { NavSection, LessonPlan } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { TeachingMethodsPage } from './pages/TeachingMethodsPage';
import { TeachingSkillsPage } from './pages/TeachingSkillsPage';
import { ClassroomManagementPage } from './pages/ClassroomManagementPage';
import { LessonPlannerPage } from './pages/LessonPlannerPage';
import { SmartTechniquesPage } from './pages/SmartTechniquesPage';
import { StudentPsychologyPage } from './pages/StudentPsychologyPage';
import { PracticeQuizPage } from './pages/PracticeQuizPage';
import { ResourcesPage } from './pages/ResourcesPage';

export function App() {
  const [section, setSection] = useState<NavSection>('home');
  const [selectedItemId, setSelectedItemId] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);
  const [incomingTemplate, setIncomingTemplate] = useState<Omit<LessonPlan, 'id' | 'updatedAt'> | null>(null);

  const navigate = (next: NavSection, itemId?: string) => {
    setSection(next);
    setSelectedItemId(itemId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleOpenTemplate = (tpl: Omit<LessonPlan, 'id' | 'updatedAt'>) => {
    setIncomingTemplate(tpl);
    navigate('planner');
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-clip">
      <Header active={section} onNavigate={(s) => navigate(s)} onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1">
        {section === 'home' && <HomePage onNavigate={navigate} />}
        {section === 'methods' && <TeachingMethodsPage initialSelectedId={selectedItemId} />}
        {section === 'skills' && <TeachingSkillsPage initialSelectedId={selectedItemId} />}
        {section === 'management' && <ClassroomManagementPage initialSelectedId={selectedItemId} />}
        {section === 'planner' && (
          <LessonPlannerPage
            incomingTemplate={incomingTemplate}
            onClearIncoming={() => setIncomingTemplate(null)}
          />
        )}
        {section === 'techniques' && <SmartTechniquesPage initialSelectedId={selectedItemId} />}
        {section === 'psychology' && <StudentPsychologyPage initialSelectedId={selectedItemId} />}
        {section === 'practice' && <PracticeQuizPage initialSelectedId={selectedItemId} />}
        {section === 'resources' && (
          <ResourcesPage initialSelectedId={selectedItemId} onOpenTemplate={handleOpenTemplate} />
        )}
      </main>

      <Footer onNavigate={(s) => navigate(s)} />

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onJump={navigate} />
      <ToastContainer />
    </div>
  );
}

export default App;
