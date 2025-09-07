
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { generateDescriptionAndTags } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { DescriptionAndTags } from '../../types';

interface Params {
  title: string;
  topic: string;
}

const DescriptionTagGenerator: React.FC = () => {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const { data, isLoading, error, execute, clear } = useGemini<DescriptionAndTags, Params>(generateDescriptionAndTags);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && topic) {
      execute({ title, topic });
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };
  
  const inputStyles = "mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400";

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Description & Tag Generator</h2>
          <p className="text-gray-600 dark:text-gray-400">Generate SEO-optimized descriptions, tags, and hashtags.</p>
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Video Title</label>
            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inputStyles} placeholder="e.g., How to Make Sourdough Bread"/>
          </div>
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Brief Video Topic</label>
            <textarea id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} rows={3} className={inputStyles} placeholder="e.g., A beginner-friendly guide to making a sourdough starter and baking your first loaf."></textarea>
          </div>
          <div className="flex justify-end gap-2">
            {data && <Button type="button" variant="secondary" onClick={() => { clear(); setTitle(''); setTopic(''); }}>Clear</Button>}
            <Button type="submit" isLoading={isLoading} disabled={!title || !topic}>Generate</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}

      {data && (
        <Card>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Generated Description</h3>
              <div className="relative">
                <textarea readOnly value={data.description} rows={10} className={`${inputStyles} resize-none`}></textarea>
                 <Button variant="ghost" size="sm" onClick={() => handleCopy(data.description)} className="absolute top-2 right-2">Copy</Button>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Hashtags</h3>
              <div className="flex flex-wrap gap-2">
                {data.hashtags.map((tag, i) => <span key={i} className="bg-primary-100 text-primary-800 text-sm font-medium px-2.5 py-0.5 rounded-full dark:bg-primary-900 dark:text-primary-300">{tag}</span>)}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                {data.tags.map((tag, i) => <span key={i} className="bg-gray-200 text-gray-800 text-xs font-medium px-2 py-1 rounded-md dark:bg-gray-700 dark:text-gray-200">{tag}</span>)}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default DescriptionTagGenerator;
