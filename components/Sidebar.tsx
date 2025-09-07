



import React from 'react';
import { NAV_ITEMS, TOOLS, TOOL_CATEGORIES } from '../constants';
import { ToolCategory, Tool } from '../types';
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon } from '@heroicons/react/24/outline';
import Tooltip from './common/Tooltip';

interface SidebarProps {
  activeView: string;
  onSelectView: (view: string) => void;
  onSelectTool: (toolId: string) => void;
  isSidebarOpen: boolean;
  isCollapsed: boolean;
  toggleCollapse: () => void;
}

const NavLink: React.FC<{item: {id: string; name: string; icon: any}, activeView: string, isCollapsed: boolean, onClick: () => void}> = ({ item, activeView, isCollapsed, onClick }) => {
    const isActive = activeView === item.id;
    const linkContent = (
         <a
            href="#"
            onClick={(e) => { e.preventDefault(); onClick(); }}
            className={`relative flex items-center p-2.5 my-1 rounded-lg text-slate-300 hover:bg-primary-500/10 hover:text-white group transition-colors duration-200 ${isActive ? 'text-white font-semibold' : ''}`}
        >
            {isActive && <div className="absolute left-0 h-6 w-1 bg-primary-400 rounded-r-full"></div>}
            <item.icon className={`w-6 h-6 shrink-0 ml-2 ${isActive ? 'text-primary-400' : 'text-slate-400 group-hover:text-white'}`} />
            <span className={`ml-4 transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>{item.name}</span>
        </a>
    );

    if (isCollapsed) {
        return <Tooltip text={item.name}>{linkContent}</Tooltip>;
    }
    return linkContent;
}


const Sidebar: React.FC<SidebarProps> = ({ activeView, onSelectView, onSelectTool, isSidebarOpen, isCollapsed, toggleCollapse }) => {
  
  const navItemsToShow = NAV_ITEMS;
  
  return (
    <aside className={`fixed top-0 left-0 z-40 h-screen bg-dark-nav transition-all duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className="h-full flex flex-col">
        {/* Logo */}
        <div className={`flex items-center h-16 px-4 shrink-0 ${isCollapsed ? 'justify-center' : 'justify-start'}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-primary-500 shrink-0">
                <path fillRule="evenodd" d="M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm5 3v8h5.5a3.5 3.5 0 000-7H8zm2 2h3.5a1.5 1.5 0 010 3H10v-3z" clipRule="evenodd" />
            </svg>
            <span className={`self-center text-xl font-semibold whitespace-nowrap text-white ml-2 transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>CreatorFlow</span>
        </div>
        
        {/* Nav */}
        <nav className="flex-1 px-2.5 py-4 overflow-y-auto">
          <ul className="space-y-1 font-medium">
            {navItemsToShow.map(item => (
              <li key={item.id}>
                <NavLink item={item} activeView={activeView} isCollapsed={isCollapsed} onClick={() => onSelectView(item.id)} />
              </li>
            ))}
          </ul>
          
          {/* Tool Categories */}
          <div className={`pt-4 mt-4 space-y-4 font-medium border-t border-slate-700 transition-opacity duration-200 ${isCollapsed ? 'opacity-0 h-0 invisible' : 'opacity-100'}`}>
              {TOOL_CATEGORIES.map(category => (
                <div key={category}>
                  <h3 className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">{category}</h3>
                  <ul className="space-y-1">
                    {TOOLS.filter(t => t.category === category).map(tool => (
                      <li key={tool.id}>
                        <a href="#" onClick={(e) => { e.preventDefault(); onSelectTool(tool.id); }}
                          className={`flex items-center p-2 rounded-lg text-slate-300 hover:bg-primary-500/10 hover:text-white group text-sm transition-colors duration-200 ${activeView === tool.id ? 'bg-primary-500/15 !text-primary-300 font-semibold' : ''}`}>
                          <tool.icon className={`w-5 h-5 shrink-0 mr-3 ${activeView === tool.id ? 'text-primary-400' : 'text-slate-500 group-hover:text-slate-300 transition-colors duration-200'}`} />
                          <span className="truncate">{tool.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
        </nav>

        {/* Collapse Button */}
        <div className="p-4 shrink-0 border-t border-slate-700 mt-auto">
           <button
                onClick={toggleCollapse}
                className="flex items-center p-2.5 w-full rounded-lg text-slate-300 hover:bg-primary-500/10 hover:text-white group transition-colors duration-200"
            >
                {isCollapsed ? <ChevronDoubleRightIcon className="w-6 h-6 shrink-0 text-slate-400" /> : <ChevronDoubleLeftIcon className="w-6 h-6 shrink-0 text-slate-400" />}
                <span className={`ml-4 text-sm font-medium transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>Collapse</span>
            </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;