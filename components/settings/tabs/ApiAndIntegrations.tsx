
import React, { useState, useEffect } from 'react';
import Card from '../../common/Card';
import Button from '../../common/Button';

const ApiAndIntegrations: React.FC = () => {
    const [apiKey, setApiKey] = useState('');
    const [status, setStatus] = useState<'saved' | 'unsaved' | 'cleared' | 'none'>('none');

    useEffect(() => {
        const storedKey = localStorage.getItem('gemini-api-key');
        if (storedKey) {
            setApiKey(storedKey);
            setStatus('saved');
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('gemini-api-key', apiKey);
        setStatus('saved');
    };

    const handleClear = () => {
        localStorage.removeItem('gemini-api-key');
        setApiKey('');
        setStatus('cleared');
    };
    
    const inputStyles = "font-mono mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400";

    return (
        <div className="space-y-6">
            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Google Gemini API Key</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    CreatorFlow uses the Google Gemini API to power its tools. To use this application, you must provide your own Gemini API key. Your key is stored securely in your browser's local storage and is never sent to our servers.
                </p>
                <div className="space-y-2">
                    <label htmlFor="api-key" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Enter your Gemini API Key
                    </label>
                    <input
                        id="api-key"
                        type="password"
                        value={apiKey}
                        onChange={(e) => {
                            setApiKey(e.target.value);
                            setStatus('unsaved');
                        }}
                        className={inputStyles}
                        placeholder="AIzaSy..."
                    />
                     <p className="text-xs text-gray-500">
                        Don't have a key? Get one from{" "}
                        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">
                           Google AI Studio
                        </a>.
                    </p>
                </div>
                <div className="mt-4 flex justify-between items-center">
                    <div>
                        {status === 'saved' && apiKey && <p className="text-sm text-green-600 dark:text-green-400">API Key saved successfully!</p>}
                        {status === 'cleared' && <p className="text-sm text-yellow-600 dark:text-yellow-500">API Key cleared.</p>}
                    </div>
                    <div className="flex gap-2">
                        {apiKey && <Button variant="secondary" onClick={handleClear}>Clear Key</Button>}
                        <Button onClick={handleSave} disabled={!apiKey || status === 'saved'}>Save Key</Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default ApiAndIntegrations;
