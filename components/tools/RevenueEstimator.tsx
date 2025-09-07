
import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { estimateRevenue } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { RevenueEstimation } from '../../types';
import { ArrowDownIcon, ArrowUpIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';

const RevenueEstimator: React.FC = () => {
    const [niche, setNiche] = useState('');
    const [views, setViews] = useState('100000');
    const { data, isLoading, error, execute, clear } = useGemini<RevenueEstimation, { niche: string, views: number }>(estimateRevenue);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numViews = parseInt(views, 10);
        if (niche && !isNaN(numViews)) {
            execute({ niche, views: numViews });
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    }

    return (
        <div className="space-y-6">
            <Card>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Revenue Estimator</h2>
                    <p className="text-gray-600 dark:text-gray-400">Estimate potential AdSense revenue based on your niche and view count.</p>
                    <div>
                        <label htmlFor="niche" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Niche</label>
                        <input id="niche" type="text" value={niche} onChange={(e) => setNiche(e.target.value)} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400" placeholder="e.g., 'Personal Finance'" />
                    </div>
                    <div>
                        <label htmlFor="views" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Anticipated Views</label>
                        <input id="views" type="number" value={views} onChange={(e) => setViews(e.target.value)} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400" placeholder="e.g., 100000" />
                    </div>
                    <div className="flex justify-end gap-2">
                        {data && <Button type="button" variant="secondary" onClick={() => { clear(); setNiche(''); setViews('100000'); }}>Clear</Button>}
                        <Button type="submit" isLoading={isLoading} disabled={!niche || !views}>Estimate Revenue</Button>
                    </div>
                </form>
            </Card>

            {isLoading && <Spinner />}
            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {data && (
                <Card>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                            <EstimateCard icon={ArrowDownIcon} title="Low Estimate" value={formatCurrency(data.low_estimate)} color="text-red-500" />
                            <EstimateCard icon={CurrencyDollarIcon} title="Average Estimate" value={formatCurrency(data.average_estimate)} color="text-yellow-500" />
                            <EstimateCard icon={ArrowUpIcon} title="High Estimate" value={formatCurrency(data.high_estimate)} color="text-green-500" />
                        </div>
                        <div>
                            <h3 className="text-md font-semibold text-gray-900 dark:text-white mt-6 mb-2">Reasoning</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">{data.reasoning}</p>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};

const EstimateCard: React.FC<{ icon: React.FC<any>, title: string, value: string, color: string }> = ({ icon: Icon, title, value, color }) => (
    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl">
        <Icon className={`w-8 h-8 mx-auto mb-2 ${color}`} />
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <p className={`text-3xl font-bold text-gray-800 dark:text-white mt-1`}>{value}</p>
    </div>
);

export default RevenueEstimator;
