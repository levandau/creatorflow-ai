import React, { useState, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import { findToolById, NAV_ITEMS } from './constants';
import Footer from './components/Footer';
import TermsAndConditions from './components/pages/TermsAndConditions';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import SettingsPage from './components/settings/SettingsPage';
import TutorialPage from './components/pages/TutorialPage';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleSelectView = (view: string) => {
    setActiveView(view);
    setSidebarOpen(false);
  };
  
  const handleSelectTool = (toolId: string) => {
    setActiveView(toolId);
    setSidebarOpen(false);
  }

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const toggleCollapse = useCallback(() => {
      setIsCollapsed(prev => !prev);
  }, []);
  
  const getPageTitle = () => {
    if (activeView === 'terms') return 'Terms & Conditions';
    if (activeView === 'privacy') return 'Privacy Policy';
    
    const tool = findToolById(activeView);
    if(tool) return tool.name;
    
    const navItem = NAV_ITEMS.find(item => item.id === activeView);
    if(navItem) return navItem.name;
    
    return 'Dashboard';
  }

  const renderContent = () => {
    const tool = findToolById(activeView);
    if (tool) {
      return React.createElement(tool.component, { tool });
    }
    
    switch (activeView) {
      case 'dashboard':
      case 'tools':
        return <Dashboard onSelectTool={handleSelectTool} />;
      case 'settings':
        return <SettingsPage onSelectView={handleSelectView} />;
       case 'projects':
        return <div className="text-white p-6">Projects Page (Coming Soon)</div>;
      case 'tutorial':
        return <TutorialPage />;
      case 'terms':
        return <TermsAndConditions />;
      case 'privacy':
        return <PrivacyPolicy />;
      default:
        return <Dashboard onSelectTool={handleSelectTool} />;
    }
  };
  
  const mainContentMargin = isCollapsed ? 'sm:ml-20' : 'sm:ml-64';

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-light dark:bg-dark text-gray-800 dark:text-gray-200 font-sans">
        <Sidebar 
            activeView={activeView} 
            onSelectView={handleSelectView}
            onSelectTool={handleSelectTool}
            isSidebarOpen={isSidebarOpen} 
            isCollapsed={isCollapsed}
            toggleCollapse={toggleCollapse}
        />
        <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${mainContentMargin}`}>
          <Header pageTitle={getPageTitle()} toggleSidebar={toggleSidebar} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto">
            <div className="container mx-auto px-6 py-8">
              {renderContent()}
            </div>
          </main>
          <Footer onSelectView={handleSelectView} />
        </div>
        {isSidebarOpen && (
            <div onClick={toggleSidebar} className="fixed inset-0 bg-black/50 z-30 sm:hidden"></div>
        )}
      </div>
    </ThemeProvider>
  );
};

export default App;