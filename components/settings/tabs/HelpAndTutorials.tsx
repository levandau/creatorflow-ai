
import React from 'react';
import Card from '../../common/Card';
import Button from '../../common/Button';
import Accordion from '../../common/Accordion';
import { PlayCircleIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

const HelpAndTutorials: React.FC = () => {
    const faqs = [
        {
            title: "How do I use the Video Idea Generator?",
            content: "Simply enter a topic or niche in the input field and click 'Generate Ideas'. The AI will provide a list of potential video titles and concepts for you to explore."
        },
        {
            title: "What's the difference between Pro and Premium plans?",
            content: "The Pro plan unlocks powerful tools like Keyword Research and Channel Analyzer. The Premium plan gives you access to everything, including our most advanced features like the Thumbnail Idea Generator and Competitor Research."
        },
        {
            title: "How does the Channel Analyzer work?",
            content: "The Channel Analyzer uses Google Search to gather public information about a YouTube channel. It then uses AI to provide actionable suggestions on thumbnails, titles, content strategy, and engagement."
        },
    ];

    return (
        <div className="space-y-6">
            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Video Tutorials</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a href="#" className="group block">
                        <div className="relative">
                            <img src="https://i.ytimg.com/vi/exS0k0q5g_E/maxresdefault.jpg" alt="Tutorial thumbnail" className="rounded-lg aspect-video object-cover"/>
                            <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                                <PlayCircleIcon className="h-16 w-16 text-white/80 group-hover:text-white group-hover:scale-110 transition-transform"/>
                            </div>
                        </div>
                        <p className="font-semibold mt-2 text-gray-800 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400">Getting Started with CreatorFlow</p>
                    </a>
                    <a href="#" className="group block">
                        <div className="relative">
                            <img src="https://i.ytimg.com/vi/qW5aBmmAFr4/maxresdefault.jpg" alt="Tutorial thumbnail" className="rounded-lg aspect-video object-cover"/>
                             <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                                <PlayCircleIcon className="h-16 w-16 text-white/80 group-hover:text-white group-hover:scale-110 transition-transform"/>
                            </div>
                        </div>
                        <p className="font-semibold mt-2 text-gray-800 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400">Mastering the Script Generator</p>
                    </a>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h3>
                <Accordion items={faqs} />
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Need More Help?</h3>
                <div className="flex items-center justify-between">
                    <p className="text-gray-600 dark:text-gray-400">Our support team is here to assist you.</p>
                    <Button>
                        <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                        Contact Support
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default HelpAndTutorials;