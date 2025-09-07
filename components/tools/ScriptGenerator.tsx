import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { generateScript } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { VideoScript } from '../../types';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

interface ScriptParams {
  title: string;
  tone: string;
}

const ScriptGenerator: React.FC = () => {
  const [title, setTitle] = useState('');
  const [tone, setTone] = useState('Educational');
  const { data: script, isLoading, error, execute, clear } = useGemini<VideoScript, ScriptParams>(generateScript);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && tone) {
      execute({ title, tone });
    }
  };

  const tones = ['Educational', 'Storytelling', 'Review', 'Comedy', 'Inspirational'];

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">AI Script Generator</h2>
          <p className="text-gray-600 dark:text-gray-400">Create a full YouTube video script from a title and tone.</p>
          
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Video Title or Topic</label>
            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400" placeholder="e.g., 'The Ultimate Guide to Time Management'"/>
          </div>

          <div>
            <label htmlFor="tone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tone</label>
            <select id="tone" value={tone} onChange={(e) => setTone(e.target.value)} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              {tones.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          
          <div className="flex justify-end gap-2">
            {script && <Button type="button" variant="secondary" onClick={() => { clear(); setTitle(''); }}>Clear</Button>}
            <Button type="submit" isLoading={isLoading} disabled={!title}>Generate Script</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}

      {script && (
        <Card>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400">Hook (Intro)</h3>
              <p className="text-gray-700 dark:text-gray-300 mt-1 whitespace-pre-wrap">{script.hook}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400">Main Points</h3>
              <ul className="space-y-3 mt-2">
                {script.main_points.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <ChevronRightIcon className="h-5 w-5 text-primary-500 mr-2 shrink-0 mt-1" />
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap flex-1">{point}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400">Outro (Conclusion)</h3>
              <p className="text-gray-700 dark:text-gray-300 mt-1 whitespace-pre-wrap">{script.outro}</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default ScriptGenerator;