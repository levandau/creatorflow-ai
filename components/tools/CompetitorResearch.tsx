
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { analyzeCompetitors } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { CompetitorAnalysis, GroundingChunk } from '../../types';
import { CheckIcon, LinkIcon } from '@heroicons/react/24/outline';

interface Params {
    niche: string;
    competitors: string[];
}

const CompetitorResearch: React.FC = () => {
    const [niche, setNiche] = useState('');
    const [competitorsText, setCompetitorsText] = useState('');
    const { data, isLoading, error, execute, clear } = useGemini<CompetitorAnalysis & { groundingChunks?: GroundingChunk[] }, Params>(analyzeCompetitors);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const competitors = competitorsText.split('\n').filter(c => c.trim() !== '');
        if (niche && competitors.length > 0) {
            execute({ niche, competitors });
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Competitor Research</h2>
                    <p className="text-gray-600 dark:text-gray-400">Analyze your competitors to find what works and how you can stand out.</p>
                    <div>
                        <label htmlFor="niche" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Your Niche
                        </label>
                        <input
                            id="niche"
                            type="text"
                            value={niche}
                            onChange={(e) => setNiche(e.target.value)}
                            className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
                            placeholder="e.g., 'DIY Home Improvement'"
                        />
                    </div>
                    <div>
                        <label htmlFor="competitors" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Competitor Channels (one per line)
                        </label>
                        <textarea
                            id="competitors"
                            rows={4}
                            value={competitorsText}
                            onChange={(e) => setCompetitorsText(e.target.value)}
                            className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
                            placeholder="e.g., MrBeast&#10;Marques Brownlee"
                        />
                    </div>
                    <div className="flex justify-end gap-2">
                        {data && <Button type="button" variant="secondary" onClick={() => { clear(); setNiche(''); setCompetitorsText(''); }}>Clear</Button>}
                        <Button type="submit" isLoading={isLoading} disabled={!niche || !competitorsText}>Analyze Competitors</Button>
                    </div>
                </form>
            </Card>

            {isLoading && <Spinner />}
            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {data && (
                <Card>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400">Analysis Summary</h3>
                            <p className="mt-2 text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{data.analysis_summary}</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400">Actionable Steps</h3>
                            <ul className="mt-2 space-y-2">
                                {data.action_steps.map((step, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckIcon className="w-5 h-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                                        <p className="text-gray-700 dark:text-gray-300">{step}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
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

export default CompetitorResearch;
