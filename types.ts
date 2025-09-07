
import type { ReactNode, ComponentProps } from 'react';

export enum ToolCategory {
  CONTENT_STRATEGY = 'Content Strategy',
  VIDEO_CREATION = 'Video Creation',
  CHANNEL_ANALYSIS = 'Channel Analysis',
  GROWTH_REVENUE = 'Growth & Revenue',
}

export type Plan = 'Free' | 'Pro' | 'Premium' | 'Lifetime';

export interface User {
    name: string;
    email: string;
    password?: string;
    plan: Plan;
    joinDate: string;
    avatar: string;
    role: 'user' | 'admin';
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  subheading: string;
  category: ToolCategory;
  icon: (props: ComponentProps<'svg'>) => ReactNode;
  component: React.ComponentType<{ tool?: Tool }>;
  plan: Plan;
}

export interface VideoIdea {
  title: string;
  concept: string;
}

export interface KeywordCluster {
  clusterName: string;
  keywords: string[];
}

export interface ContentPlanPost {
    day: string;
    title: string;
    concept: string;
}

export interface ContentPlanWeek {
    week: number;
    posts: ContentPlanPost[];
}

export interface VideoScript {
    hook: string;
    main_points: string[];
    outro: string;
}

export interface DescriptionAndTags {
    description: string;
    tags: string[];
    hashtags: string[];
}

export interface ThumbnailConcept {
    concept_name: string;
    layout: string;
    background: string;
    visual_element: string;
    text_overlay: string;
    colors: string;
}

export interface ChannelAnalysis {
    thumbnail_analysis: string[];
    title_description_optimization: string[];
    content_consistency: string[];
    engagement_strategies: string[];
}

export interface CompetitorAnalysis {
    analysis_summary: string;
    action_steps: string[];
}

export interface PerformancePrediction {
    virality_score: number;
    virality_rationale: string;
    engagement_score: number;
    engagement_rationale: string;
}

export interface RevenueEstimation {
    low_estimate: number;
    average_estimate: number;
    high_estimate: number;
    reasoning: string;
}

export interface MonetizationPlan {
    strategy_name: string;
    description: string;
    fit_reason: string;
    first_step: string;
}

export interface GroundingChunk {
    web?: {
        uri?: string;
        title?: string;
    }
}