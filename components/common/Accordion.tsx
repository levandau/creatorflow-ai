
import React, { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-4 text-left text-gray-800 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800/50 px-2 rounded-t-lg"
        aria-expanded={isOpen}
      >
        <span className="font-semibold">{title}</span>
        <ChevronDownIcon
          className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="p-4 text-gray-600 dark:text-gray-400 bg-slate-50 dark:bg-slate-800/50 rounded-b-lg">
          {children}
        </div>
      </div>
    </div>
  );
};


interface AccordionProps {
    items: {
        title: string;
        content: React.ReactNode;
    }[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
    return (
        <div className="w-full">
            {items.map((item, index) => (
                <AccordionItem key={index} title={item.title}>
                    {item.content}
                </AccordionItem>
            ))}
        </div>
    );
};

export default Accordion;