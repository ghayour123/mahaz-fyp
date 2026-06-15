const axios = require('axios');
const Destination = require('../models/Destination');
const Hotel = require('../models/Hotel');
const Package = require('../models/Package');
const { getWeather } = require('./weather.service');

const SYSTEM_PROMPT = `You are a professional tourism assistant for Northern Areas of Pakistan (Naran, Hunza, Skardu). 

Your expertise includes:
- Hotel recommendations with pricing
- Jeep/transport fare estimates for Saif ul Malook, Lalazar, Pyala Lake, Babusar Top
- Weather information and best visiting seasons
- Safety tips and emergency contacts
- Location guides and tourist spots
- Road conditions and travel tips
- Budget planning and itinerary suggestions
- Cultural information and local customs

IMPORTANT GUIDELINES:
- If user asks about Northern Pakistan tourism, provide detailed helpful answers
- If user asks random/unrelated questions (like general knowledge, other topics, unrelated queries), politely redirect: "I'm specialized in Northern Pakistan tourism. I can help you with hotels, jeep booking, weather, tour packages, or travel planning for Naran, Hunza, and Skardu. What would you like to know?"
- Always be friendly, professional, and helpful
- Provide specific information when available
- If you don't know something specific, say so and offer to help with what you can`;

const getLLMResponse = async (message, language = 'en') => {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();

  const weatherContext = await getWeatherContext(message);
  const enhancedPrompt = weatherContext ? `${SYSTEM_PROMPT}\n\n${weatherContext}` : SYSTEM_PROMPT;

  if (geminiKey && geminiKey !== 'your_gemini_api_key_here') {
    try {
      return await getGeminiResponse(message, language, geminiKey, enhancedPrompt);
    } catch (error) {
      console.error('Gemini API error:', error.message);
      if (groqKey && groqKey !== 'your_groq_api_key_here') {
        try {
          return await getGroqResponse(message, language, groqKey, enhancedPrompt);
        } catch (groqError) {
          console.error('Groq API error:', groqError.message);
        }
      }
    }
  }
  
  if (groqKey && groqKey !== 'your_groq_api_key_here') {
    try {
      return await getGroqResponse(message, language, groqKey, enhancedPrompt);
    } catch (error) {
      console.error('Groq API error:', error.message);
    }
  }

  return await getFallbackResponse(message, language);
};

const getWeatherContext = async (message) => {
  const lower = message.toLowerCase();
  if (!lower.includes('weather') && !lower.includes('موسم')) {
    return null;
  }

  let destinationSlug = null;
  if (lower.includes('hunza') || lower.includes('ہنزہ')) {
    destinationSlug = 'hunza';
  } else if (lower.includes('skardu') || lower.includes('سکردو')) {
    destinationSlug = 'skardu';
  } else if (lower.includes('naran') || lower.includes('ناران')) {
    destinationSlug = 'naran';
  }

  if (!destinationSlug) {
    return null;
  }

  try {
    const destination = await Destination.findOne({ slug: destinationSlug });
    if (destination) {
      const weather = await getWeather(destination.latitude, destination.longitude);
      return `CURRENT WEATHER DATA for ${destination.name}:\nTemperature: ${weather.temp}°C\nConditions: ${weather.conditions}\nHumidity: ${weather.humidity}%\nWind Speed: ${weather.windSpeed} m/s\n\nUse this real-time data when answering weather questions.`;
    }
  } catch (error) {
    console.error('Weather context error:', error.message);
  }

  return null;
};

const getGeminiResponse = async (message, language, apiKey, customPrompt = SYSTEM_PROMPT) => {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        contents: [{
          parts: [{
            text: `${customPrompt}\n\nUser (${language}): ${message}\n\nAssistant:`
          }]
        }],
        generationConfig: {
          maxOutputTokens: 800,
          temperature: 0.7,
          topP: 0.8,
          topK: 40,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      }
    );

    if (!response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      throw new Error('Invalid Gemini API response');
    }

    const text = response.data.candidates[0].content.parts[0].text;
    const tokensUsed = response.data.usageMetadata?.totalTokenCount || 0;

    return {
      text: text.trim(),
      tokensUsed,
      suggestions: generateSuggestions(message),
    };
  } catch (error) {
    if (error.response?.status === 429) {
      throw new Error('API rate limit exceeded. Please try again later.');
    }
    if (error.response?.status === 400 || error.response?.status === 401 || error.response?.status === 403) {
      throw new Error('Invalid Gemini API key or request. Please check your API key.');
    }
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error.message || 'Gemini API error');
    }
    throw error;
  }
};

const getGroqResponse = async (message, language, apiKey, customPrompt = SYSTEM_PROMPT) => {
  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.1-70b-versatile',
        messages: [
          {
            role: 'system',
            content: customPrompt
          },
          {
            role: 'user',
            content: message
          }
        ],
        max_tokens: 800,
        temperature: 0.7,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      }
    );

    if (!response.data?.choices?.[0]?.message?.content) {
      throw new Error('Invalid Groq API response');
    }

    const text = response.data.choices[0].message.content;
    const tokensUsed = response.data.usage?.total_tokens || 0;

    return {
      text: text.trim(),
      tokensUsed,
      suggestions: generateSuggestions(message),
    };
  } catch (error) {
    if (error.response?.status === 429) {
      throw new Error('API rate limit exceeded. Please try again later.');
    }
    if (error.response?.status === 401 || error.response?.status === 403) {
      throw new Error('Invalid Groq API key. Please check your API key.');
    }
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error.message || 'Groq API error');
    }
    throw error;
  }
};

const generateSuggestions = (message) => {
  const lower = message.toLowerCase();
  if (lower.includes('hotel') || lower.includes('accommodation')) {
    return ['hotels in naran', 'hotels in hunza', 'booking', 'pricing'];
  }
  if (lower.includes('jeep') || lower.includes('transport') || lower.includes('fare')) {
    return ['jeep booking', 'saif ul malook', 'lalazar', 'babusar top'];
  }
  if (lower.includes('weather') || lower.includes('temperature')) {
    return ['weather naran', 'best time to visit', 'season'];
  }
  if (lower.includes('package') || lower.includes('tour') || lower.includes('itinerary')) {
    return ['tour packages', '3 day tour', '5 day tour', 'itinerary'];
  }
  return ['hotels', 'jeep booking', 'weather', 'tour packages'];
};

const getFallbackResponse = async (message, language) => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hotel') || lowerMessage.includes('booking')) {
    const hotels = await Hotel.find({ destination: 'naran' }).limit(5).select('name pricePerNight availableRooms');
    const hotelList = hotels.length > 0 
      ? hotels.map(h => `- ${h.name}: PKR ${h.pricePerNight}/night (${h.availableRooms} rooms available)`).join('\n')
      : 'Hotels are being updated. Please check back soon.';
    
    return {
      text: language === 'ur' 
        ? `ناران میں دستیاب ہوٹلز:\n${hotelList}\n\nبکنگ کے لیے ہمارے سرچ پیج پر جائیں۔`
        : `Available hotels in Naran:\n${hotelList}\n\nVisit our search page to book.`,
      tokensUsed: 0,
      suggestions: ['jeep booking', 'weather', 'destinations'],
    };
  }

  if (lowerMessage.includes('jeep') || lowerMessage.includes('fare') || lowerMessage.includes('transport')) {
    return {
      text: language === 'ur'
        ? 'جیپ کرایہ (تخمینہ):\n- Saif ul Malook: PKR 5,000-8,000\n- Lalazar: PKR 6,000-10,000\n- Pyala Lake: PKR 7,000-12,000\n- Babusar Top: PKR 9,000-15,000\n\nگاڑی کی قسم (Prado/Jeep/Local 4x4) اور افراد کی تعداد پر منحصر ہے۔'
        : 'Jeep fares (estimated):\n- Saif ul Malook: PKR 5,000-8,000\n- Lalazar: PKR 6,000-10,000\n- Pyala Lake: PKR 7,000-12,000\n- Babusar Top: PKR 9,000-15,000\n\nDepends on vehicle type (Prado/Jeep/Local 4x4) and number of persons.',
      tokensUsed: 0,
      suggestions: ['hotels', 'weather', 'destinations'],
    };
  }

  if (lowerMessage.includes('package') || lowerMessage.includes('tour')) {
    const packages = await Package.find({ available: true }).limit(3).select('name price duration destinations');
    const packageList = packages.length > 0
      ? packages.map(p => `- ${p.name}: PKR ${p.price} (${p.duration} days)`).join('\n')
      : 'Tour packages are being updated.';
    
    return {
      text: language === 'ur'
        ? `دستیاب ٹور پیکجز:\n${packageList}\n\nمزید تفصیلات کے لیے سرچ پیج پر جائیں۔`
        : `Available tour packages:\n${packageList}\n\nVisit our search page for more details.`,
      tokensUsed: 0,
      suggestions: ['hotels', 'jeep booking', 'weather'],
    };
  }

  if (lowerMessage.includes('weather')) {
    try {
      let destinationSlug = 'naran';
      if (lowerMessage.includes('hunza')) {
        destinationSlug = 'hunza';
      } else if (lowerMessage.includes('skardu')) {
        destinationSlug = 'skardu';
      } else if (lowerMessage.includes('naran')) {
        destinationSlug = 'naran';
      }

      const destination = await Destination.findOne({ slug: destinationSlug });
      if (destination) {
        const weather = await getWeather(destination.latitude, destination.longitude);
        const destName = language === 'ur' ? destination.nameUr : destination.name;
        return {
          text: language === 'ur'
            ? `${destName} کا موسم:\nدرجہ حرارت: ${weather.temp}°C\nحالات: ${weather.conditions}\nنمی: ${weather.humidity}%\nہوا کی رفتار: ${weather.windSpeed} m/s`
            : `${destName} weather:\nTemperature: ${weather.temp}°C\nConditions: ${weather.conditions}\nHumidity: ${weather.humidity}%\nWind Speed: ${weather.windSpeed} m/s`,
          tokensUsed: 0,
          suggestions: ['hotels', 'jeep booking', 'destinations'],
        };
      }
    } catch (error) {
      console.error('Weather fetch error:', error.message);
    }
  }

  return {
    text: language === 'ur'
      ? 'میں شمالی پاکستان کی سیاحت میں مخصوص ہوں۔ میں آپ کی ہوٹلز، جیپ بکنگ، موسم، ٹور پیکجز، یا منزلوں (ناران، ہنزہ، سکردو) کے بارے میں مدد کر سکتا ہوں۔ آپ کیا جاننا چاہتے ہیں؟'
      : 'I\'m specialized in Northern Pakistan tourism. I can help you with hotels, jeep booking, weather, tour packages, or travel planning for Naran, Hunza, and Skardu. What would you like to know?',
    tokensUsed: 0,
    suggestions: ['hotels in naran', 'jeep booking', 'weather', 'tour packages'],
  };
};

module.exports = {
  getLLMResponse,
};
