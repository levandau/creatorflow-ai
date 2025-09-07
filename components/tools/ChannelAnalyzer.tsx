import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { analyzeChannel } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { ChannelAnalysis, GroundingChunk } from '../../types';
import { CheckIcon, LinkIcon } from '@heroicons/react/24/outline';

const ChannelAnalyzer: React.FC = () => {
  const [url, setUrl] = useState('');
  const { data, isLoading, error, execute, clear } = useGemini<ChannelAnalysis & { groundingChunks?: GroundingChunk[] }, string>(analyzeChannel);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      execute(url);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Channel Analyzer</h2>
          <p className="text-gray-600 dark:text-gray-400">Get AI-powered suggestions to improve your channel based on public data.</p>
          <div>
            <label htmlFor="url" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              YouTube Channel URL
            </label>
            <input
              id="url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
              placeholder="e.g., https://www.youtube.com/@MrBeast"
            />
          </div>
          <div className="flex justify-end gap-2">
            {data && <Button type="button" variant="secondary" onClick={() => { clear(); setUrl(''); }}>Clear</Button>}
            <Button type="submit" isLoading={isLoading} disabled={!url}>Analyze Channel</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}

      {data && (
        <Card>
          <div className="space-y-6">
            <AnalysisSection title="Thumbnail Analysis" points={data.thumbnail_analysis} />
            <AnalysisSection title="Title & Description Optimization" points={data.title_description_optimization} />
            <AnalysisSection title="Content Consistency" points={data.content_consistency} />
            <AnalysisSection title="Engagement Strategies" points={data.engagement_strategies} />
            
            {data.groundingChunks && data.groundingChunks.length > 0 && (
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sources</h3>
                    <ul className="mt-2 space-y-2">
                        {data.groundingChunks.map((chunk, index) => (
                            chunk.web?.uri && (
                                <li key={index} className="flex items-start">
                                    <LinkIcon className="h-4 w-4 text-gray-400 dark:text-gray-500 mr-2 mt-1 shrink-0" />
                                    <a href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-sm text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-200 break-all">
                                        {chunk.web.title || chunk.web.uri}
                                    </a>
                                </li>
                            )
                        ))}
                    </ul>
                </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

const AnalysisSection: React.FC<{ title: string; points?: string[] }> = ({ title, points }) => {
    if(!points || points.length === 0) return null;
    return (
      <div>
        <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400">{title}</h3>
        <ul className="mt-2 space-y-2">
          {points.map((point, index) => (
            <li key={index} className="flex items-start">
              <CheckIcon className="w-5 h-5 text-green-500 mr-2 mt-0.5 shrink-0" />
              <p className="text-gray-700 dark:text-gray-300">{point}</p>
            </li>
          ))}
        </ul>
      </div>
    )
};

export default ChannelAnalyzer;