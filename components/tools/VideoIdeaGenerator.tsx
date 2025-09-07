import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { generateVideoIdeas } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { VideoIdea } from '../../types';

const VideoIdeaGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const { data: ideas, isLoading, error, execute, clear } = useGemini<VideoIdea[], string>(generateVideoIdeas);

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
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">AI Video Idea Generator</h2>
          <p className="text-gray-600 dark:text-gray-400">Enter a topic or niche to get engaging video ideas.</p>
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Topic or Niche
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
              placeholder="e.g., 'Productivity hacks for developers'"
            />
          </div>
          <div className="flex justify-end gap-2">
             {ideas && <Button type="button" variant="secondary" onClick={() => { clear(); setTopic(''); }}>Clear</Button>}
             <Button type="submit" isLoading={isLoading} disabled={!topic}>Generate Ideas</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}
      
      {ideas && (
        <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Generated Ideas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ideas.map((idea, index) => (
                <div key={index} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
                    <h4 className="font-bold text-primary-600 dark:text-primary-400">{idea.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{idea.concept}</p>
                </div>
            ))}
            </div>
        </Card>
      )}
    </div>
  );
};

export default VideoIdeaGenerator;