import React from 'react';
import { Tool } from '../types';
import { TOOLS, TOOL_CATEGORIES } from '../constants';
import Card from './common/Card';
import Button from './common/Button';

interface DashboardProps {
  onSelectTool: (toolId: string) => void;
}

const ToolCard: React.FC<{ tool: Tool; onSelectTool: (toolId: string) => void; }> = ({ tool, onSelectTool }) => {
    return (
      <Card
        className="group hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/20 dark:hover:shadow-primary-500/10 transition-all duration-300 cursor-pointer h-full flex flex-col"
        onClick={() => onSelectTool(tool.id)}
      >
        <div className="flex justify-start">
            <div className="flex-shrink-0 h-16 w-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-pink-500/10 text-primary-400">
                <tool.icon className="h-8 w-8" />
            </div>
        </div>

        <div className="mt-4 flex-grow">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{tool.name}</h3>
            <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">{tool.subheading}</p>
        </div>

        <div className="mt-4 text-right">
            <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Use Now &rarr;
            </span>
        </div>
      </Card>
    );
};

const Dashboard: React.FC<DashboardProps> = ({ onSelectTool }) => {
  return (
    <div className="space-y-12">
      <div className="bg-gradient-to-br from-primary-700 via-dark-card to-dark-card rounded-2xl p-8 text-center shadow-lg border border-slate-200/80 dark:border-slate-800">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">Welcome to CreatorFlow AI 🚀</h1>
          <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
              Turn your ideas into viral videos in minutes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button onClick={() => onSelectTool('content-calendar')}>Plan Content</Button>
              <Button onClick={() => onSelectTool('script-generator')}>Write Script</Button>
              <Button onClick={() => onSelectTool('channel-analyzer')}>Analyze Channel</Button>
          </div>
      </div>

      {TOOL_CATEGORIES.map(category => (
        <div key={category}>
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            {TOOLS.filter(tool => tool.category === category).map(tool => (
              <ToolCard key={tool.id} tool={tool} onSelectTool={onSelectTool} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;