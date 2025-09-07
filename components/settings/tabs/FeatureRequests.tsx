
import React from 'react';
import Card from '../../common/Card';
import Button from '../../common/Button';
import { LightBulbIcon } from '@heroicons/react/24/outline';
import { ArrowUpIcon } from '@heroicons/react/24/solid';

const FeatureRequests: React.FC = () => {
    const features = [
        { id: 1, title: "Direct integration with Adobe Premiere Pro", votes: 102, status: 'Planned' },
        { id: 2, title: "AI-powered B-roll footage suggestions", votes: 88, status: 'Considering' },
        { id: 3, title: "Automated Shorts creation from long-form videos", votes: 75, status: 'In Progress' },
        { id: 4, title: "Brand deal / sponsorship marketplace", votes: 43, status: 'Considering' },
    ];

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'Planned': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
            case 'In Progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
            case 'Considering': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Have a great idea?</h3>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">Help us shape the future of CreatorFlow.</p>
                    </div>
                    <Button className="mt-4 sm:mt-0">
                        <LightBulbIcon className="w-5 h-5 mr-2" />
                        Suggest a Feature
                    </Button>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Popular Requests</h3>
                <div className="space-y-3">
                    {features.map(feature => (
                        <div key={feature.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <div className="flex items-center">
                                <Button variant="secondary" className="mr-4">
                                    <ArrowUpIcon className="w-4 h-4 mr-2" />
                                    {feature.votes}
                                </Button>
                                <div>
                                    <p className="font-medium text-gray-800 dark:text-gray-200">{feature.title}</p>
                                </div>
                            </div>
                             <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getStatusClass(feature.status)}`}>
                                {feature.status}
                            </span>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default FeatureRequests;