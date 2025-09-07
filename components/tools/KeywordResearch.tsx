
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { researchKeywords } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { KeywordCluster } from '../../types';

const KeywordResearch: React.FC = () => {
  const [topic, setTopic] = useState('');
  const { data: clusters, isLoading, error, execute, clear } = useGemini<KeywordCluster[], string>(researchKeywords);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic) {
      execute(topic);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Keyword & Topic Research</h2>
          <p className="text-gray-600 dark:text-gray-400">Find high-volume, low-competition keywords for your topic.</p>
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Topic
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
              placeholder="e.g., 'sustainable living'"
            />
          </div>
          <div className="flex justify-end gap-2">
            {clusters && <Button type="button" variant="secondary" onClick={() => { clear(); setTopic(''); }}>Clear</Button>}
            <Button type="submit" isLoading={isLoading} disabled={!topic}>Research Keywords</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}

      {clusters && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Keyword Clusters</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clusters.map(({ clusterName, keywords }, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
                <h4 className="font-bold text-primary-600 dark:text-primary-400 mb-3">{clusterName}</h4>
                <ul className="space-y-2">
                  {keywords.map((keyword, kwIndex) => (
                    <li key={kwIndex} className="text-sm text-gray-600 dark:text-gray-300 bg-slate-100 dark:bg-slate-700/60 px-2 py-1 rounded-md">
                      {keyword}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default KeywordResearch;
