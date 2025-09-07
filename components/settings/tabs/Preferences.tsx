
import React from 'react';
import Card from '../../common/Card';
import { useTheme } from '../../../hooks/useTheme';
import { TOOLS } from '../../../constants';

const ToggleSwitch: React.FC<{ label: string, enabled: boolean, onChange: () => void }> = ({ label, enabled, onChange }) => (
    <div
        onClick={onChange}
        role="switch"
        aria-checked={enabled}
        className={`${enabled ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'} relative inline-flex items-center h-6 rounded-full w-11 cursor-pointer transition-colors`}
    >
        <span className="sr-only">{label}</span>
        <span className={`${enabled ? 'translate-x-6' : 'translate-x-1'} inline-block w-4 h-4 transform bg-white rounded-full transition-transform`} />
    </div>
);


const Preferences: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="space-y-6">
            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Appearance</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-medium text-gray-800 dark:text-gray-200">Dark Mode</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Toggle between light and dark themes.</p>
                        </div>
                        <ToggleSwitch label="Dark Mode" enabled={theme === 'dark'} onChange={toggleTheme} />
                    </div>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">General</h3>
                <div className="space-y-4">
                     <div className="flex justify-between items-center">
                        <div>
                             <p className="font-medium text-gray-800 dark:text-gray-200">Show AI Suggestions</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Enable or disable helpful AI hints.</p>
                        </div>
                        <ToggleSwitch label="Show AI Suggestions" enabled={true} onChange={() => {}} />
                    </div>
                    <div>
                        <label htmlFor="default-module" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                           Default Tool on Startup
                        </label>
                        <select
                            id="default-module"
                             className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                             defaultValue="idea-generator"
                        >
                            {TOOLS.map(tool => <option key={tool.id} value={tool.id}>{tool.name}</option>)}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="language" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                           Language
                        </label>
                        <select
                            id="language"
                             className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                             defaultValue="en-US"
                        >
                           <option value="en-US">English (United States)</option>
                           <option value="es" disabled>Español (Coming Soon)</option>
                           <option value="fr" disabled>Français (Coming Soon)</option>
                        </select>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Preferences;