



import React from 'react';
import {
  HomeIcon,
  PencilSquareIcon,
  MagnifyingGlassIcon,
  ChartBarIcon,
  BanknotesIcon,
  Cog6ToothIcon,
  WrenchScrewdriverIcon,
  LightBulbIcon,
  QueueListIcon,
  CalendarDaysIcon,
  SparklesIcon,
  DocumentTextIcon,
  CpuChipIcon,
  UserGroupIcon,
  PresentationChartLineIcon,
  CurrencyDollarIcon,
  BriefcaseIcon,
  Cog8ToothIcon,
  QuestionMarkCircleIcon,
  CodeBracketSquareIcon,
  BookOpenIcon,
  SpeakerWaveIcon,
} from '@heroicons/react/24/outline';
import { Tool, ToolCategory } from './types';

// Tool Components
import VideoIdeaGenerator from './components/tools/VideoIdeaGenerator';
import KeywordResearch from './components/tools/KeywordResearch';
import ScriptGenerator from './components/tools/ScriptGenerator';
import TitleGenerator from './components/tools/TitleGenerator';
import DescriptionTagGenerator from './components/tools/DescriptionTagGenerator';
import ChannelAnalyzer from './components/tools/ChannelAnalyzer';
import MonetizationPlanner from './components/tools/MonetizationPlanner';
import TextToSpeech from './components/tools/TextToSpeech';
import ContentCalendarGenerator from './components/tools/ContentCalendarGenerator';
import ShortsCaptionGenerator from './components/tools/ShortsCaptionGenerator';
import ThumbnailIdeaGenerator from './components/tools/ThumbnailIdeaGenerator';
import CompetitorResearch from './components/tools/CompetitorResearch';
import PerformancePredictor from './components/tools/PerformancePredictor';
import RevenueEstimator from './components/tools/RevenueEstimator';

export const TOOLS: Tool[] = [
  // --- Content Strategy ---
  {
    id: 'idea-generator',
    name: 'Video Idea Generator',
    description: 'Suggests engaging video ideas from a topic.',
    subheading: 'Kickstart your content strategy',
    category: ToolCategory.CONTENT_STRATEGY,
    icon: (props) => <LightBulbIcon {...props} />,
    component: VideoIdeaGenerator,
    plan: 'Free',
  },
  {
    id: 'keyword-research',
    name: 'Keyword Research',
    description: 'Finds high-volume, low-competition keywords.',
    subheading: 'Dominate search results',
    category: ToolCategory.CONTENT_STRATEGY,
    icon: (props) => <MagnifyingGlassIcon {...props} />,
    component: KeywordResearch,
    plan: 'Pro',
  },
  {
    id: 'content-calendar',
    name: 'Content Calendar',
    description: 'Generates a weekly or monthly content plan.',
    subheading: 'Plan your content with AI',
    category: ToolCategory.CONTENT_STRATEGY,
    icon: (props) => <CalendarDaysIcon {...props} />,
    component: ContentCalendarGenerator,
    plan: 'Pro',
  },

  // --- Video Creation ---
  {
    id: 'script-generator',
    name: 'Script Generator',
    description: 'Creates full video scripts in various tones.',
    subheading: 'From idea to script in minutes',
    category: ToolCategory.VIDEO_CREATION,
    icon: (props) => <DocumentTextIcon {...props} />,
    component: ScriptGenerator,
    plan: 'Free',
  },
  {
    id: 'ai-voiceover',
    name: 'AI Voiceover Generator',
    description: 'Create voiceovers from text using realistic voices.',
    subheading: 'Bring your scripts to life',
    category: ToolCategory.VIDEO_CREATION,
    icon: (props) => <SpeakerWaveIcon {...props} />,
    component: TextToSpeech,
    plan: 'Free',
  },
  {
    id: 'title-generator',
    name: 'Title Generator',
    description: 'Suggests optimized and catchy YouTube titles.',
    subheading: 'Craft titles that get clicks',
    category: ToolCategory.VIDEO_CREATION,
    icon: (props) => <SparklesIcon {...props} />,
    component: TitleGenerator,
    plan: 'Free',
  },
  {
    id: 'desc-tag-generator',
    name: 'Description & Tag Generator',
    description: 'Generates descriptions and tags for SEO.',
    subheading: 'Optimize your video\'s visibility',
    category: ToolCategory.VIDEO_CREATION,
    icon: (props) => <QueueListIcon {...props} />,
    component: DescriptionTagGenerator,
    plan: 'Pro',
  },
  {
    id: 'shorts-caption-generator',
    name: 'Shorts Caption Generator',
    description: 'Creates catchy captions for YouTube Shorts.',
    subheading: 'Create viral Shorts captions',
    category: ToolCategory.VIDEO_CREATION,
    icon: (props) => <PencilSquareIcon {...props} />,
    component: ShortsCaptionGenerator,
    plan: 'Premium',
  },
  {
    id: 'thumbnail-generator',
    name: 'Thumbnail Idea Generator',
    description: 'Suggests thumbnail layouts and concepts.',
    subheading: 'Design click-worthy thumbnails',
    category: ToolCategory.VIDEO_CREATION,
    icon: (props) => <CpuChipIcon {...props} />,
    component: ThumbnailIdeaGenerator,
    plan: 'Premium',
  },

  // --- Channel Analysis ---
  {
    id: 'channel-analyzer',
    name: 'Channel Analyzer',
    description: 'Analyzes a channel and provides suggestions.',
    subheading: 'Get a full health-check',
    category: ToolCategory.CHANNEL_ANALYSIS,
    icon: (props) => <PresentationChartLineIcon {...props} />,
    component: ChannelAnalyzer,
    plan: 'Pro',
  },
  {
    id: 'competitor-research',
    name: 'Competitor Research',
    description: 'Compares with competitor channels.',
    subheading: 'Learn from what works',
    category: ToolCategory.CHANNEL_ANALYSIS,
    icon: (props) => <UserGroupIcon {...props} />,
    component: CompetitorResearch,
    plan: 'Premium',
  },
  
  // --- Growth & Revenue ---
  {
    id: 'performance-predictor',
    name: 'Performance Predictor',
    description: 'Estimates potential views and engagement.',
    subheading: 'Estimate your video\'s success',
    category: ToolCategory.GROWTH_REVENUE,
    icon: (props) => <ChartBarIcon {...props} />,
    component: PerformancePredictor,
    plan: 'Premium',
  },
  {
    id: 'revenue-estimator',
    name: 'Revenue Estimator',
    description: 'Estimates AdSense revenue from views.',
    subheading: 'Forecast your potential earnings',
    category: ToolCategory.GROWTH_REVENUE,
    icon: (props) => <CurrencyDollarIcon {...props} />,
    component: RevenueEstimator,
    plan: 'Pro',
  },
  {
    id: 'monetization-planner',
    name: 'Monetization Planner',
    description: 'Recommends diverse monetization paths.',
    subheading: 'Explore revenue streams beyond ads',
    category: ToolCategory.GROWTH_REVENUE,
    icon: (props) => <BanknotesIcon {...props} />,
    component: MonetizationPlanner,
    plan: 'Free',
  },
];

export const TOOL_CATEGORIES = [
  ToolCategory.CONTENT_STRATEGY,
  ToolCategory.VIDEO_CREATION,
  ToolCategory.CHANNEL_ANALYSIS,
  ToolCategory.GROWTH_REVENUE,
];

export const NAV_ITEMS = [
  { id: 'dashboard', name: 'Dashboard', icon: HomeIcon },
  { id: 'tools', name: 'All Tools', icon: WrenchScrewdriverIcon },
  { id: 'projects', name: 'Projects', icon: BriefcaseIcon },
  { id: 'tutorial', name: 'Tutorial', icon: BookOpenIcon },
  { id: 'settings', name: 'Settings', icon: Cog6ToothIcon },
];

export const findToolById = (id: string): Tool | undefined => TOOLS.find(tool => tool.id === id);


export const SETTINGS_TABS = [
    { id: 'preferences', name: 'Preferences', icon: Cog8ToothIcon, description: 'Customize your CreatorFlow experience.' },
    { id: 'api', name: 'API & Integrations', icon: CodeBracketSquareIcon, description: 'Manage your API keys and integrations.' },
    { id: 'help', name: 'Help & Tutorials', icon: QuestionMarkCircleIcon, description: 'Get help and watch tutorials.' },
    { id: 'features', name: 'Feature Requests', icon: LightBulbIcon, description: 'Suggest new features and vote on ideas.' },
];