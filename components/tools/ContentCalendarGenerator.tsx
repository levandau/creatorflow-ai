
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { generateContentCalendar } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { ContentPlanWeek } from '../../types';

interface Params {
    niche: string;
    frequency: 'weekly' | 'monthly';
}

const ContentCalendarGenerator: React.FC = () => {
    const [niche, setNiche] = useState('');
    const [frequency, setFrequency] = useState<'weekly' | 'monthly'>('monthly');
    const { data: calendar, isLoading, error, execute, clear } = useGemini<ContentPlanWeek[], Params>(generateContentCalendar);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (niche) {
            execute({ niche, frequency });
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Content Calendar Generator</h2>
                    <p className="text-gray-600 dark:text-gray-400">Plan your content for a week or a month in advance.</p>
                    
                    <div>
                        <label htmlFor="niche" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your Niche</label>
                        <input id="niche" type="text" value={niche} onChange={(e) => setNiche(e.target.value)} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400" placeholder="e.g., 'Retro Gaming'"/>
                    </div>

                    <div>
                        <label htmlFor="frequency" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Plan Frequency</label>
                        <select id="frequency" value={frequency} onChange={(e) => setFrequency(e.target.value as 'weekly' | 'monthly')} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                            <option value="monthly">Monthly</option>
                            <option value="weekly">Weekly</option>
                        </select>
                    </div>
                    
                    <div className="flex justify-end gap-2">
                        {calendar && <Button type="button" variant="secondary" onClick={() => { clear(); setNiche(''); }}>Clear</Button>}
                        <Button type="submit" isLoading={isLoading} disabled={!niche}>Generate Calendar</Button>
                    </div>
                </form>
            </Card>

            {isLoading && <Spinner />}
            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {calendar && (
                <Card>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Content Calendar</h3>
                    <div className="space-y-6">
                        {calendar.map((weekData) => (
                            <div key={weekData.week}>
                                <h4 className="text-lg font-bold text-primary-600 dark:text-primary-400 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">Week {weekData.week}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {weekData.posts.map((post, postIndex) => (
                                        <div key={postIndex} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
                                            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">{post.day}</p>
                                            <h5 className="font-bold text-gray-800 dark:text-white mt-1">{post.title}</h5>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{post.concept}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
};

export default ContentCalendarGenerator;
