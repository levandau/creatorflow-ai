
import React, { useState } from 'react';
import { SETTINGS_TABS } from '../../constants';
import Card from '../common/Card';
import Preferences from './tabs/Preferences';
import HelpAndTutorials from './tabs/HelpAndTutorials';
import FeatureRequests from './tabs/FeatureRequests';
import ApiAndIntegrations from './tabs/ApiAndIntegrations';

interface SettingsPageProps {
  onSelectView: (view: string) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ onSelectView }) => {
  const [activeTab, setActiveTab] = useState('preferences');

  const renderContent = () => {
    switch (activeTab) {
      case 'preferences':
        return <Preferences />;
      case 'api':
        return <ApiAndIntegrations />;
      case 'help':
        return <HelpAndTutorials />;
      case 'features':
        return <FeatureRequests />;
      default:
        return <Preferences />;
    }
  };

  const activeTabInfo = SETTINGS_TABS.find(tab => tab.id === activeTab);

  return (
    <div className="lg:flex lg:gap-8">
      <aside className="lg:w-1/4 mb-8 lg:mb-0">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Settings</h2>
        <Card className="p-2">
            <nav className="space-y-1">
                {SETTINGS_TABS.map((tab) => (
                    <a
                    key={tab.id}
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        setActiveTab(tab.id);
                    }}
                    className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                        activeTab === tab.id
                        ? 'bg-primary-500/10 text-primary-600 dark:text-primary-300 dark:bg-primary-500/20'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200'
                    }`}
                    >
                    <tab.icon className="h-5 w-5 mr-3" />
                    <span>{tab.name}</span>
                    </a>
                ))}
            </nav>
        </Card>
      </aside>
      
      <main className="lg:w-3/4">
        <div className='mb-6'>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{activeTabInfo?.name}</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{activeTabInfo?.description}</p>
        </div>
        {renderContent()}
      </main>
    </div>
  );
};

export default SettingsPage;