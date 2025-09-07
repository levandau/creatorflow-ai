
import React from 'react';
import Card from '../common/Card';
import { Tool } from '../../types';

interface MockToolProps {
  tool: Tool;
}

const MockTool: React.FC<MockToolProps> = ({ tool }) => {
  return (
    <Card>
      <div className="text-center py-12">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 dark:bg-primary-900">
          <tool.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">{tool.name}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">{tool.description}</p>
        <p className="mt-4 text-lg font-bold text-yellow-500">Feature Coming Soon!</p>
        <p className="mt-1 text-gray-500 dark:text-gray-400">This tool is currently under development. Stay tuned!</p>
      </div>
    </Card>
  );
};

export default MockTool;
