import React, { useState, useEffect } from 'react';
import * as apiKeyService from '../../services/apiKeyService';
import Card from '../common/Card';
import Button from '../common/Button';

const ApiKeyManager: React.FC = () => {
  const [keys, setKeys] = useState('');
  const [savedKeyCount, setSavedKeyCount] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadedKeys = apiKeyService.getApiKeys();
    setKeys(loadedKeys.join('\n'));
    setSavedKeyCount(loadedKeys.length);
  }, []);

  const handleSave = () => {
    try {
      apiKeyService.saveApiKeys(keys);
      const newCount = apiKeyService.getApiKeys().length;
      setSavedKeyCount(newCount);
      setMessage(`Successfully saved ${newCount} API key(s).`);
      setTimeout(() => setMessage(''), 3000); // Clear message after 3 seconds
    } catch (error) {
      setMessage('Failed to save API keys.');
      console.error(error);
    }
  };

  const inputStyles = "font-mono mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400";

  return (
    <div className="space-y-6">
        <Card>
             <h1 className="text-2xl font-bold text-gray-900 dark:text-white">API Key Management</h1>
            <p className="mt-1 text-gray-500 dark:text-gray-400">
                Manage the Google Gemini API keys used by the application. These keys will be rotated for all users.
            </p>
        </Card>
        <Card>
            <div className="space-y-4">
                 <div>
                    <label htmlFor="api-keys" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        API Keys (one per line)
                    </label>
                    <textarea
                        id="api-keys"
                        rows={8}
                        value={keys}
                        onChange={(e) => setKeys(e.target.value)}
                        className={inputStyles}
                        placeholder="Enter API keys here, one on each line..."
                    />
                     <p className="text-xs text-gray-500 mt-2">
                        Get your keys from{" "}
                        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">
                           Google AI Studio
                        </a>.
                    </p>
                </div>
                <div className="flex justify-between items-center">
                     <div>
                        {message && <p className="text-sm text-green-600 dark:text-green-400">{message}</p>}
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                            {savedKeyCount} key(s) currently active.
                        </span>
                        <Button onClick={handleSave} disabled={!keys}>Save Keys</Button>
                    </div>
                </div>
            </div>
        </Card>
    </div>
  );
};

export default ApiKeyManager;
