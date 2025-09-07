
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { generateThumbnailIdeas } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { ThumbnailConcept } from '../../types';

const ThumbnailIdeaGenerator: React.FC = () => {
  const [title, setTitle] = useState('');
  const { data: concepts, isLoading, error, execute, clear } = useGemini<ThumbnailConcept[], string>(generateThumbnailIdeas);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title) {
      execute(title);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Thumbnail Idea Generator</h2>
          <p className="text-gray-600 dark:text-gray-400">Get AI-powered concepts for click-worthy thumbnails.</p>
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Video Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
              placeholder="e.g., 'I Built a Working Iron Man Suit'"
            />
          </div>
          <div className="flex justify-end gap-2">
            {concepts && <Button type="button" variant="secondary" onClick={() => { clear(); setTitle(''); }}>Clear</Button>}
            <Button type="submit" isLoading={isLoading} disabled={!title}>Generate Concepts</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}

      {concepts && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {concepts.map((concept, index) => (
            <Card key={index}>
                <h3 className="text-lg font-bold text-primary-600 dark:text-primary-400 mb-3">{concept.concept_name}</h3>
                <div className="space-y-3 text-sm">
                    <ConceptDetail label="Layout" value={concept.layout} />
                    <ConceptDetail label="Background" value={concept.background} />
                    <ConceptDetail label="Visual Element" value={concept.visual_element} />
                    <ConceptDetail label="Text Overlay" value={concept.text_overlay} />
                    <ConceptDetail label="Colors & Mood" value={concept.colors} />
                </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const ConceptDetail: React.FC<{label: string, value: string}> = ({ label, value }) => (
    <div>
        <p className="font-semibold text-gray-700 dark:text-gray-300">{label}</p>
        <p className="text-gray-600 dark:text-gray-400">{value}</p>
    </div>
);

export default ThumbnailIdeaGenerator;
