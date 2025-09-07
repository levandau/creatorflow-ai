import React, { useState } from 'react';
import { useGemini } from '../../hooks/useGemini';
import { planMonetization } from '../../services/geminiService';
import Card from '../common/Card';
import Button from '../common/Button';
import Spinner from '../common/Spinner';
import { MonetizationPlan } from '../../types';

interface Params {
  niche: string;
  size: string;
}

const MonetizationPlanner: React.FC = () => {
  const [niche, setNiche] = useState('');
  const [size, setSize] = useState('Small (0-10k subs)');
  const { data: plans, isLoading, error, execute, clear } = useGemini<MonetizationPlan[], Params>(planMonetization);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (niche && size) {
      execute({ niche, size });
    }
  };

  const channelSizes = ['Small (0-10k subs)', 'Medium (10k-100k subs)', 'Large (100k+ subs)'];

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Monetization Planner</h2>
          <p className="text-gray-600 dark:text-gray-400">Discover diverse monetization paths beyond AdSense.</p>
          
          <div>
            <label htmlFor="niche" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your Niche</label>
            <input id="niche" type="text" value={niche} onChange={(e) => setNiche(e.target.value)} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400" placeholder="e.g., 'Home cooking'"/>
          </div>

          <div>
            <label htmlFor="size" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Channel Size</label>
            <select id="size" value={size} onChange={(e) => setSize(e.target.value)} className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              {channelSizes.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          
          <div className="flex justify-end gap-2">
            {plans && <Button type="button" variant="secondary" onClick={() => { clear(); setNiche(''); }}>Clear</Button>}
            <Button type="submit" isLoading={isLoading} disabled={!niche}>Generate Plan</Button>
          </div>
        </form>
      </Card>

      {isLoading && <Spinner />}
      {error && <Card><p className="text-red-500">{error}</p></Card>}

      {plans && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recommended Monetization Strategies</h3>
          <div className="space-y-4">
            {plans.map((plan, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
                <h4 className="font-bold text-primary-600 dark:text-primary-400">{plan.strategy_name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{plan.description}</p>
                <div className="mt-3 border-t dark:border-slate-700 pt-3">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Why it fits:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{plan.fit_reason}</p>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-2">First Step:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{plan.first_step}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default MonetizationPlanner;