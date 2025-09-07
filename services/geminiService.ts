



import { GoogleGenAI, GenerateContentResponse, Type, GroundingChunk } from "@google/genai";
import { 
  VideoIdea, 
  KeywordCluster, 
  ContentPlanWeek,
  VideoScript,
  DescriptionAndTags,
  ThumbnailConcept,
  ChannelAnalysis,
  CompetitorAnalysis,
  PerformancePrediction,
  RevenueEstimation,
  MonetizationPlan
} from '../types';

const getAiClient = () => {
    const apiKey = localStorage.getItem('gemini-api-key');
    if (!apiKey) {
        throw new Error("API Key not found. Please set your Gemini API key in the Settings > API & Integrations page.");
    }
    return new GoogleGenAI({ apiKey });
};


const parseJsonResponse = <T,>(text: string): T | null => {
  try {
    const cleanedText = text.replace(/^```json\s*|```\s*$/g, '').trim();
    return JSON.parse(cleanedText) as T;
  } catch (error) {
    console.error("Failed to parse JSON response:", error);
    console.error("Original text:", text);
    return null;
  }
};


const generateContent = async <T,>(prompt: string, schema: any, config?: any): Promise<T> => {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            ...config,
            responseMimeType: "application/json",
            responseSchema: schema,
        }
    });
    const parsed = parseJsonResponse<T>(response.text);
    if (!parsed) {
        throw new Error("The AI returned an invalid response. Please try again.");
    }
    return parsed;
};


const generateContentWithSearch = async <T,>(prompt: string, propertiesSchema: Record<string, any>): Promise<T & { groundingChunks?: GroundingChunk[] }> => {
    const ai = getAiClient();
    const searchResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          tools: [{googleSearch: {}}],
        },
    });

    const expectedKeys = Object.keys(propertiesSchema);
    // The response is not guaranteed to be JSON, so we have to ask the model to format it.
    const formattingPrompt = `Based on the following text, extract the key information and format it as a valid JSON object. The text is: "${searchResponse.text}". The JSON object should only contain these keys: ${expectedKeys.join(', ')}. If a key is not present in the text, omit it from the JSON.`;
    
    const textResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: formattingPrompt,
        config: { 
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: propertiesSchema,
            }
        }
    });

    const groundingChunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] | undefined;
    const parsedData = parseJsonResponse<T>(textResponse.text);
    
    if(!parsedData){
        throw new Error("The AI returned an invalid response from the search result. Please try again.");
    }

    return { ...parsedData, groundingChunks } as T & { groundingChunks?: GroundingChunk[] };
};

// --- API Functions ---

export const generateVideoIdeas = (topic: string): Promise<VideoIdea[]> => {
  const prompt = `You are an expert YouTube strategist. Generate 12 viral video ideas for a channel focused on '${topic}'. For each idea, provide a catchy title and a brief concept. Include a mix of trending and evergreen ideas.`;
  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        concept: { type: Type.STRING },
      },
      required: ['title', 'concept']
    }
  };
  return generateContent(prompt, schema);
};

export const researchKeywords = (topic: string): Promise<KeywordCluster[]> => {
    const prompt = `As a YouTube SEO expert, analyze the topic '${topic}'. Generate a list of 20 related high-volume, low-competition keywords. Group these keywords into 3-5 thematic clusters. Respond with an array of objects, where each object has "clusterName" and "keywords" properties.`;
    const schema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                clusterName: { type: Type.STRING, description: "The name of the keyword cluster." },
                keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of keywords belonging to this cluster." }
            },
            required: ['clusterName', 'keywords']
        }
    };
    return generateContent(prompt, schema);
};

export const generateContentCalendar = ({ niche, frequency }: { niche: string, frequency: 'weekly' | 'monthly' }): Promise<ContentPlanWeek[]> => {
    const prompt = `Create a ${frequency} content calendar for a YouTube channel in the '${niche}' niche. For each week, suggest 2 video posts. For each post, provide a video idea (title and brief concept).`;
    const schema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                week: { type: Type.NUMBER },
                posts: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            day: { type: Type.STRING },
                            title: { type: Type.STRING },
                            concept: { type: Type.STRING },
                        },
                        required: ['day', 'title', 'concept']
                    }
                }
            },
            required: ['week', 'posts']
        }
    };
    return generateContent(prompt, schema);
}

export const generateScript = ({ title, tone }: { title: string; tone: string }): Promise<VideoScript> => {
    const prompt = `You are a professional scriptwriter. Write a complete YouTube video script for a video titled '${title}' with a '${tone}' tone. The script should include an engaging introduction (hook), 3-4 main content sections with clear talking points, and a conclusion with a call to action.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            hook: { type: Type.STRING },
            main_points: { type: Type.ARRAY, items: { type: Type.STRING } },
            outro: { type: Type.STRING },
        },
        required: ['hook', 'main_points', 'outro']
    };
    return generateContent(prompt, schema);
}

export const generateTitles = (topic: string): Promise<{ titles: string[] }> => {
    const prompt = `Generate 10 highly clickable and SEO-optimized YouTube titles for a video about '${topic}'. Use strong hooks, numbers, questions, and curiosity gaps.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            titles: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['titles']
    };
    return generateContent(prompt, schema);
}

export const generateDescriptionAndTags = ({ title, topic }: { title: string; topic: string }): Promise<DescriptionAndTags> => {
    const prompt = `Based on the video title '${title}' and topic '${topic}', write an SEO-optimized YouTube description. Include a hook, a summary, and placeholder for timestamps and links. Also, generate a list of 20 relevant tags and 5 hashtags.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            description: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['description', 'tags', 'hashtags']
    };
    return generateContent(prompt, schema);
};

export const generateShortsCaptions = (topic: string): Promise<{ captions: string[] }> => {
    const prompt = `Generate 5 catchy and engaging captions for a YouTube Short about '${topic}'. Keep them short and punchy. Include relevant hashtags.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            captions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['captions']
    };
    return generateContent(prompt, schema);
}

export const generateThumbnailIdeas = (title: string): Promise<ThumbnailConcept[]> => {
    const prompt = `Act as a YouTube design expert. Based on the video title '${title}', suggest 3 different thumbnail concepts. For each concept, describe the ideal layout, background, main visual element, text overlay (short and bold), and color psychology to maximize click-through rate.`;
    const schema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                concept_name: { type: Type.STRING },
                layout: { type: Type.STRING },
                background: { type: Type.STRING },
                visual_element: { type: Type.STRING },
                text_overlay: { type: Type.STRING },
                colors: { type: Type.STRING },
            },
            required: ['concept_name', 'layout', 'background', 'visual_element', 'text_overlay', 'colors']
        }
    };
    return generateContent(prompt, schema);
}

export const analyzeChannel = (channelUrl: string): Promise<ChannelAnalysis & { groundingChunks?: GroundingChunk[] }> => {
    const prompt = `Analyze the YouTube channel from '${channelUrl}'. Based on public information from Google Search, provide an analysis. Give actionable suggestions on: 1. Thumbnail consistency and appeal. 2. Title and description optimization. 3. Content consistency and scheduling. 4. Potential engagement strategies. Format your response as a JSON object with keys: 'thumbnail_analysis', 'title_description_optimization', 'content_consistency', 'engagement_strategies', where each value is an array of string suggestions.`;
    const propertiesSchema = {
        thumbnail_analysis: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions for thumbnail consistency and appeal." },
        title_description_optimization: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions for title and description optimization." },
        content_consistency: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions for content consistency and scheduling." },
        engagement_strategies: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions for potential engagement strategies." },
    };
    return generateContentWithSearch(prompt, propertiesSchema);
}

export const analyzeCompetitors = ({ niche, competitors }: { niche: string; competitors: string[] }): Promise<CompetitorAnalysis & { groundingChunks?: GroundingChunk[] }> => {
    const prompt = `You are a competitive analyst for YouTube. Using Google Search, research the channels: ${competitors.join(', ')}. Identify their common successful video formats, titling strategies, and content themes. Based on this, suggest 5 actionable steps for a creator in the '${niche}' niche to compete and stand out. Format as a JSON object with 'analysis_summary' (a string) and 'action_steps' (an array of strings) keys.`;
    const propertiesSchema = {
        analysis_summary: { type: Type.STRING, description: "A summary of the competitive analysis." },
        action_steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Actionable steps to compete and stand out." },
    };
    return generateContentWithSearch(prompt, propertiesSchema);
}

export const predictPerformance = ({ title, topic }: { title: string; topic: string }): Promise<PerformancePrediction> => {
    const prompt = `Based on the video title '${title}' and topic '${topic}', predict the potential performance on a scale of 1-10 for 'Virality Potential' and 'Engagement Potential'. Also provide a short rationale for each score.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            virality_score: { type: Type.NUMBER },
            virality_rationale: { type: Type.STRING },
            engagement_score: { type: Type.NUMBER },
            engagement_rationale: { type: Type.STRING },
        },
        required: ['virality_score', 'virality_rationale', 'engagement_score', 'engagement_rationale']
    };
    return generateContent(prompt, schema);
}

export const estimateRevenue = ({ niche, views }: { niche: string; views: number }): Promise<RevenueEstimation> => {
    const prompt = `You are a YouTube monetization expert. The average CPM for the '${niche}' niche can vary. Estimate a potential AdSense revenue range for a video that gets ${views} views. Provide a low-end, average, and high-end estimate based on typical CPMs for this niche. Explain your reasoning.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            low_estimate: { type: Type.NUMBER },
            average_estimate: { type: Type.NUMBER },
            high_estimate: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
        },
        required: ['low_estimate', 'average_estimate', 'high_estimate', 'reasoning']
    };
    return generateContent(prompt, schema);
}

export const planMonetization = ({ niche, size }: { niche: string; size: string }): Promise<MonetizationPlan[]> => {
    const prompt = `For a '${size}' YouTube channel in the '${niche}' niche, recommend 5 diverse monetization strategies beyond AdSense. For each strategy, explain what it is, why it's a good fit, and the first step to get started.`;
    const schema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                strategy_name: { type: Type.STRING },
                description: { type: Type.STRING },
                fit_reason: { type: Type.STRING },
                first_step: { type: Type.STRING },
            },
            required: ['strategy_name', 'description', 'fit_reason', 'first_step']
        }
    };
    return generateContent(prompt, schema);
};