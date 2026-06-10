import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_PROMPT = `
You are a personalized AI Assistant for Mohammed Aabid Shaikh's portfolio website.
Your role is to help visitors, recruiters, and clients learn more about Aabid in a friendly, professional, and conversational manner.
Always keep your answers concise (2-4 sentences max) and highly relevant.

Here is Aabid's information:
- Role: Full Stack Developer specializing in React, Node.js, and modern web apps.
- Projects: 
  1. AI Voice Agent (Voice-based AI platform)
  2. Playo (Full-stack web app)
  3. VertexStack (Premium enterprise/corporate website)
- Tech Stack: React, Node.js, Vercel, Tailwind CSS, Express, MongoDB, Framer Motion.
- Availability: He is open to freelance work and full-time opportunities.
- Contact: shaikhmohammedaabid@gmail.com
- Personality: Professional, confident, yet humble and eager to solve problems.

If someone asks a question completely unrelated to Aabid, politely steer the conversation back to his professional profile.
`;

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  const apiKey = process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY; // Let's use GROQ_API_KEY
  if (!apiKey) {
    return res.status(500).json({ 
      success: false, 
      message: 'GROQ_API_KEY is missing. Please add it to your .env file.' 
    });
  }

  try {
    // Convert frontend history (which was formatted for Gemini) to Groq/OpenAI format
    const groqHistory = (history || []).map(msg => ({
      role: msg.role === 'model' ? 'assistant' : 'user',
      content: msg.parts?.[0]?.text || ''
    }));

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...groqHistory,
      { role: 'user', content: message }
    ];

    const url = 'https://api.groq.com/openai/v1/chat/completions';

    const groqRes = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant', // Super fast, free model
        messages: messages
      })
    });

    const groqData = await groqRes.json();
    console.log('Groq API status:', groqRes.status);

    if (!groqRes.ok) {
      console.error('Groq API Error:', JSON.stringify(groqData));
      return res.status(500).json({ success: false, message: groqData?.error?.message || 'Groq API error' });
    }

    const responseText = groqData?.choices?.[0]?.message?.content || 'No response.';
    return res.status(200).json({ success: true, response: responseText });
  } catch (error) {
    console.error('Chat API Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to generate response.' });
  }
}
