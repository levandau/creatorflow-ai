const { GoogleGenAI } = require('@google/genai');

const getAiClient = (apiKey) => {
  if (!apiKey) {
    throw new Error("API Key not found. Please set your Gemini API key in the Settings > API & Integrations page.");
  }
  return new GoogleGenAI({ apiKey });
};

const parseJsonResponse = (text) => {
  try {
    const cleanedText = text.replace(/^```json\s*|```\s*$/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Failed to parse JSON response:", error);
    console.error("Original text:", text);
    return null;
  }
};

const generateContent = async (prompt, schema, apiKey, config = {}) => {
  const ai = getAiClient(apiKey);
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      ...config,
      responseMimeType: "application/json",
      responseSchema: schema,
    }
  });
  
  const parsed = parseJsonResponse(response.text);
  if (!parsed) {
    throw new Error("The AI returned an invalid response. Please try again.");
  }
  return parsed;
};

// API Functions
exports.generateVideoIdeas = async (topic, apiKey) => {
  const prompt = `You are an expert YouTube strategist. Generate 12 viral video ideas for a channel focused on '${topic}'. For each idea, provide a catchy title and a brief concept. Include a mix of trending and evergreen ideas.`;
  
  const schema = {
    type: "ARRAY",
    items: {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        concept: { type: "STRING" },
      },
      required: ['title', 'concept']
    }
  };
  
  return generateContent(prompt, schema, apiKey);
};

exports.generateScript = async ({ title, tone }, apiKey) => {
  const prompt = `You are a professional scriptwriter. Write a complete YouTube video script for a video titled '${title}' with a '${tone}' tone. The script should include an engaging introduction (hook), 3-4 main content sections with clear talking points, and a conclusion with a call to action.`;
  
  const schema = {
    type: "OBJECT",
    properties: {
      hook: { type: "STRING" },
      main_points: { type: "ARRAY", items: { type: "STRING" } },
      outro: { type: "STRING" },
    },
    required: ['hook', 'main_points', 'outro']
  };
  
  return generateContent(prompt, schema, apiKey);
};

exports.generateTitles = async (topic, apiKey) => {
  const prompt = `Generate 10 highly clickable and SEO-optimized YouTube titles for a video about '${topic}'. Use strong hooks, numbers, questions, and curiosity gaps.`;
  
  const schema = {
    type: "OBJECT",
    properties: {
      titles: { type: "ARRAY", items: { type: "STRING" } }
    },
    required: ['titles']
  };
  
  return generateContent(prompt, schema, apiKey);
};
