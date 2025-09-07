


import React from 'react';
import Card from '../common/Card';
import { KeyIcon, LightBulbIcon, DocumentTextIcon, PresentationChartLineIcon } from '@heroicons/react/24/outline';

const TutorialPage: React.FC = () => {
    const stepIconClasses = "h-8 w-8 text-primary-500 dark:text-primary-400";
    const stepNumberClasses = "flex-shrink-0 bg-primary-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg mr-4";

    return (
        <div className="space-y-8">
            <Card>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome to the CreatorFlow Tutorial!</h1>
                <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">This guide will walk you through the essential steps to get the most out of our AI-powered toolkit for YouTube creators.</p>
            </Card>

            <Card>
                <div className="flex items-center mb-4">
                    <div className={stepNumberClasses}>1</div>
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Set Up Your API Key</h2>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="p-4 bg-primary-100 dark:bg-primary-900/50 rounded-lg">
                       <KeyIcon className={stepIconClasses} />
                    </div>
                    <div className="flex-1">
                        <p className="text-gray-700 dark:text-gray-300">
                           CreatorFlow is powered by Google's Gemini AI. To get started, you'll need to add your own Google AI Studio API key. You can get one for free and set it up in just a minute.
                        </p>
                        <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-600 dark:text-gray-400">
                            <li>Go to <strong className="text-primary-600 dark:text-primary-400">Settings</strong> in the sidebar.</li>
                            <li>Click on the <strong className="text-primary-600 dark:text-primary-400">API & Integrations</strong> tab.</li>
                            <li>Get your key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">Google AI Studio</a> and paste it into the input field.</li>
                            <li>Click <strong className="text-primary-600 dark:text-primary-400">Save Key</strong>. Your key is stored securely in your browser and never leaves your computer.</li>
                        </ol>
                    </div>
                </div>
            </Card>

            <Card>
                <div className="flex items-center mb-4">
                    <div className={stepNumberClasses}>2</div>
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Generate Your First Video Idea</h2>
                </div>
                 <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="p-4 bg-primary-100 dark:bg-primary-900/50 rounded-lg">
                       <LightBulbIcon className={stepIconClasses} />
                    </div>
                    <div className="flex-1">
                        <p className="text-gray-700 dark:text-gray-300">
                           Let's start creating! The best place to begin is by brainstorming some ideas.
                        </p>
                        <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-600 dark:text-gray-400">
                            <li>Find the <strong className="text-primary-600 dark:text-primary-400">Video Idea Generator</strong> in the sidebar under 'Content Strategy' or on the Dashboard.</li>
                            <li>Enter a broad topic or niche you're interested in (e.g., "home fitness", "digital art for beginners").</li>
                            <li>Click 'Generate Ideas'. The AI will give you a list of catchy titles and concepts to inspire you.</li>
                        </ol>
                    </div>
                </div>
            </Card>

             <Card>
                <div className="flex items-center mb-4">
                    <div className={stepNumberClasses}>3</div>
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Write a Script in Seconds</h2>
                </div>
                 <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="p-4 bg-primary-100 dark:bg-primary-900/50 rounded-lg">
                       <DocumentTextIcon className={stepIconClasses} />
                    </div>
                    <div className="flex-1">
                        <p className="text-gray-700 dark:text-gray-300">
                           Once you have an idea you like, let's create a script for it.
                        </p>
                        <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-600 dark:text-gray-400">
                            <li>Go to the <strong className="text-primary-600 dark:text-primary-400">Script Generator</strong> tool.</li>
                            <li>Enter the video title you chose or a similar topic.</li>
                            <li>Select a 'Tone' for your video (e.g., Educational, Comedy).</li>
                            <li>Click 'Generate Script'. You'll get a full script complete with a hook, main points, and an outro.</li>
                        </ol>
                    </div>
                </div>
            </Card>
            
             <Card>
                <div className="flex items-center mb-4">
                    <div className={stepNumberClasses}>4</div>
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Analyze a Channel</h2>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="p-4 bg-primary-100 dark:bg-primary-900/50 rounded-lg">
                       <PresentationChartLineIcon className={stepIconClasses} />
                    </div>
                    <div className="flex-1">
                        <p className="text-gray-700 dark:text-gray-300">
                           Get AI-driven feedback to improve a channel's performance.
                        </p>
                        <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-600 dark:text-gray-400">
                            <li>Open the <strong className="text-primary-600 dark:text-primary-400">Channel Analyzer</strong>.</li>
                            <li>Enter the URL of any public channel you want to study.</li>
                            <li>Click 'Analyze Channel'. The AI will use Google Search to find public information and provide actionable advice on thumbnails, titles, content strategy, and more.</li>
                        </ol>
                    </div>
                </div>
            </Card>

            <Card className="text-center bg-primary-50 dark:bg-primary-900/30 border-primary-200 dark:border-primary-800/50">
                <h2 className="text-2xl font-semibold text-primary-800 dark:text-primary-200">You're Ready to Create!</h2>
                <p className="mt-2 text-primary-700 dark:text-primary-300">
                   You've learned the basics! Explore the other tools to research keywords, generate descriptions, plan monetization, and more. Happy creating!
                </p>
            </Card>
        </div>
    );
};

export default TutorialPage;