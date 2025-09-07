
import React from 'react';

interface FooterProps {
    onSelectView: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onSelectView }) => {
  return (
    <footer className="w-full shrink-0">
        <div className="container mx-auto px-6 py-4">
            <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400 border-t border-slate-200 dark:border-slate-700 pt-4">
                <p>&copy; {new Date().getFullYear()} CreatorFlow AI. All rights reserved.</p>
                <div className="flex gap-4 mt-2 sm:mt-0">
                    <a href="#" onClick={(e) => {e.preventDefault(); onSelectView('terms')}} className="hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        Terms & Conditions
                    </a>
                    <a href="#" onClick={(e) => {e.preventDefault(); onSelectView('privacy')}} className="hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        Privacy Policy
                    </a>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
