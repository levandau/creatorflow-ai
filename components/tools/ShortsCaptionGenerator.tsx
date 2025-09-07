
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { generateShortsCaptions } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';

const ShortsCaptionGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const { data, isLoading, error, execute, clear } = useGemini<{ captions: string[] }, string>(generateShortsCaptions);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic) {
      execute(topic);
    }
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">AI Shorts Caption Generator</h2>
          <p className="text-gray-600 dark:text-gray-400">Generate catchy, viral captions for your YouTube Shorts.</p>
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Shorts Topic
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
              placeholder="e.g., 'a funny cat video'"
            />
          </div>
          <div className="flex justify-end gap-2">
            {data && <Button type="button" variant="secondary" onClick={() => { clear(); setTopic(''); }}>Clear</Button>}
            <Button type="submit" isLoading={isLoading} disabled={!topic}>Generate Captions</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}

      {data && data.captions && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Generated Captions</h3>
          <ul className="space-y-3">
            {data.captions.map((caption, index) => (
              <li key={index} className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
                <span className="text-gray-800 dark:text-gray-200">{caption}</span>
                <Button variant="ghost" size="sm" onClick={() => handleCopy(caption)}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 4.625-3.75-3.75m0 0-3.75 3.75M12 15V5.25" />
                  </svg>
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
};

export default ShortsCaptionGenerator;
