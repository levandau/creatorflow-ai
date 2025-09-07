
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { predictPerformance } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { PerformancePrediction } from '../../types';

interface ScoreCircleProps {
    score: number;
    label: string;
}

const ScoreCircle: React.FC<ScoreCircleProps> = ({ score, label }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 10) * circumference;
    const color = score >= 7 ? 'text-green-500' : score >= 4 ? 'text-yellow-500' : 'text-red-500';

    return (
        <div className="flex flex-col items-center">
            <div className="relative inline-flex items-center justify-center">
                <svg className="w-40 h-40">
                    <circle
                        className="text-slate-200 dark:text-slate-700"
                        strokeWidth="10"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="80"
                        cy="80"
                    />
                    <circle
                        className={color}
                        strokeWidth="10"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="80"
                        cy="80"
                        style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                    />
                </svg>
                <span className="absolute text-4xl font-bold text-gray-800 dark:text-gray-200">{score}<span className="text-xl">/10</span></span>
            </div>
            <p className="mt-2 text-lg font-semibold text-gray-700 dark:text-gray-300">{label}</p>
        </div>
    );
};

const PerformancePredictor: React.FC = () => {
    const [title, setTitle] = useState('');
    const [topic, setTopic] = useState('');
    const { data, isLoading, error, execute, clear } = useGemini<PerformancePrediction, { title: string, topic: string }>(predictPerformance);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title && topic) {
            execute({ title, topic });
        }
    };
    
    const inputStyles = "mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400";

    return (
        <div className="space-y-6">
            <Card>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Performance Predictor</h2>
                    <p className="text-gray-600 dark:text-gray-400">Estimate your video's potential for virality and engagement.</p>
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Video Title</label>
                        <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inputStyles} placeholder="e.g., 'I Survived 100 Days in Minecraft Hardcore'" />
                    </div>
                    <div>
                        <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Video Topic</label>
                        <textarea id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} rows={2} className={inputStyles} placeholder="e.g., A long-form documentary style video showing the highlights and challenges of a 100-day hardcore Minecraft survival game."></textarea>
                    </div>
                    <div className="flex justify-end gap-2">
                        {data && <Button type="button" variant="secondary" onClick={() => { clear(); setTitle(''); setTopic(''); }}>Clear</Button>}
                        <Button type="submit" isLoading={isLoading} disabled={!title || !topic}>Predict Performance</Button>
                    </div>
                </form>
            </Card>

            {isLoading && <Spinner />}
            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {data && (
                <Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <div className="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <ScoreCircle score={data.virality_score} label="Virality Potential" />
                            <p className="mt-4 text-center text-gray-600 dark:text-gray-400">{data.virality_rationale}</p>
                        </div>
                        <div className="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <ScoreCircle score={data.engagement_score} label="Engagement Potential" />
                            <p className="mt-4 text-center text-gray-600 dark:text-gray-400">{data.engagement_rationale}</p>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default PerformancePredictor;
