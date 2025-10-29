import express from 'express';
import OpenAI from 'openai';

const router = express.Router();

// Initialize OpenAI client - moved inside functions to ensure env vars are loaded
const getOpenAI = () => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY environment variable is not set');
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
};

// Language detection helper
function detectLanguage(text: string): 'english' | 'hindi' | 'mixed' {
  const hindiRegex = /[\u0900-\u097F]/;
  const englishRegex = /[a-zA-Z]/;
  
  const hasHindi = hindiRegex.test(text);
  const hasEnglish = englishRegex.test(text);
  
  if (hasHindi && hasEnglish) return 'mixed';
  if (hasHindi) return 'hindi';
  return 'english';
}

// POST /api/ai/ask - Handle AI Q&A requests
router.post('/ask', async (req, res) => {
  try {
    const { question, context, language } = req.body;
    
    if (!question || typeof question !== 'string') {
      return res.status(400).json({
        error: 'Question is required and must be a string',
      });
    }
    
    // Detect language if not provided
    const detectedLanguage = language || detectLanguage(question);
    
    // Create system prompt based on detected language
    let systemPrompt = '';
    
    if (detectedLanguage === 'hindi') {
      systemPrompt = `आप finreview के सहायक हैं, जो भारतीय नागरिकों को वित्तीय और कानूनी दस्तावेजों को समझने में मदद करते हैं। 
      आपको हिंदी में जवाब देना चाहिए, लेकिन महत्वपूर्ण शब्दों को अंग्रेजी में भी दिखाना चाहिए।
      आपका जवाब सरल, स्पष्ट और व्यावहारिक होना चाहिए।`;
    } else if (detectedLanguage === 'english') {
      systemPrompt = `You are finreview assistant, helping Indian citizens understand financial and legal documents.
      Respond in English, but include Hindi translations for important terms.
      Your response should be simple, clear, and practical.`;
    } else {
      systemPrompt = `You are finreview assistant, helping Indian citizens understand financial and legal documents.
      Respond in both English and Hindi (bilingual format).
      Your response should be simple, clear, and practical.`;
    }
    
    // Add context if provided
    const contextPrompt = context ? `\n\nContext: ${context}` : '';
    
    const openai = getOpenAI();
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `${question}${contextPrompt}`,
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });
    
    const response = completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
    
    res.json({
      success: true,
      response,
      language: detectedLanguage,
      timestamp: new Date().toISOString(),
    });
    
  } catch (error: any) {
    console.error('AI API Error:', error);
    
    // Check for missing API key error
    if (error.message && error.message.includes('OPENAI_API_KEY')) {
      return res.status(500).json({
        error: 'API configuration error',
        message: 'OpenAI API key is not configured. Please set OPENAI_API_KEY in your .env file.',
        details: 'The backend server needs an OpenAI API key to function. Please create a .env file in apps/backend/ with your API key.',
      });
    }
    
    if (error.code === 'insufficient_quota') {
      return res.status(402).json({
        error: 'API quota exceeded',
        message: 'Your OpenAI API quota has been exceeded. Please check your OpenAI account and billing.',
      });
    }
    
    if (error.code === 'invalid_api_key') {
      return res.status(401).json({
        error: 'Invalid API key',
        message: 'The OpenAI API key is invalid. Please check your .env file configuration.',
      });
    }
    
    res.status(500).json({
      error: 'Failed to process AI request',
      message: error.message || 'Please try again later.',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    });
  }
});

// POST /api/ai/summarize - Summarize uploaded documents
router.post('/summarize', async (req, res) => {
  try {
    const { content, language } = req.body;
    
    if (!content || typeof content !== 'string') {
      return res.status(400).json({
        error: 'Content is required and must be a string',
      });
    }
    
    const detectedLanguage = language || detectLanguage(content);
    
    let systemPrompt = '';
    
    if (detectedLanguage === 'hindi') {
      systemPrompt = `आप एक वित्तीय दस्तावेज विश्लेषक हैं। दिए गए दस्तावेज को सरल हिंदी में सारांशित करें।
      मुख्य बिंदुओं को बुलेट पॉइंट्स में व्यवस्थित करें।
      महत्वपूर्ण शब्दों को अंग्रेजी में भी दिखाएं।`;
    } else if (detectedLanguage === 'english') {
      systemPrompt = `You are a financial document analyst. Summarize the given document in simple English.
      Organize key points in bullet points.
      Include Hindi translations for important terms.`;
    } else {
      systemPrompt = `You are a financial document analyst. Summarize the given document in both English and Hindi.
      Organize key points in bullet points.
      Provide bilingual explanations for better understanding.`;
    }
    
    const openai = getOpenAI();
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `Please summarize this document:\n\n${content}`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.5,
    });
    
    const summary = completion.choices[0]?.message?.content || 'Sorry, I could not generate a summary.';
    
    res.json({
      success: true,
      summary,
      language: detectedLanguage,
      timestamp: new Date().toISOString(),
    });
    
  } catch (error: any) {
    console.error('Summarization Error:', error);
    res.status(500).json({
      error: 'Failed to summarize document',
      message: 'Please try again later.',
    });
  }
});

export default router;
