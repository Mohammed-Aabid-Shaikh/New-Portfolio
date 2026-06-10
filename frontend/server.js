import express from 'express'; // Triggering restart
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
// Restart for Groq
// Using direct REST API instead of SDK to avoid version compatibility issues

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Set up Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this if using another provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // IMPORTANT: Use a 16-character App Password, not your normal login password
  },
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    const htmlTemplate = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);">
        <!-- Header -->
        <div style="background-color: #000000; color: #ffffff; padding: 40px 32px; text-align: center;">
          <h2 style="margin: 0; font-size: 28px; font-weight: 800; letter-spacing: 4px; text-transform: uppercase;">New Inquiry</h2>
          <p style="margin: 12px 0 0; font-size: 14px; opacity: 0.7; letter-spacing: 1px;">PORTFOLIO DIRECT MESSAGE</p>
        </div>
        
        <!-- Body -->
        <div style="padding: 40px 32px; background-color: #ffffff;">
          <div style="margin-bottom: 28px;">
            <p style="margin: 0 0 6px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Sender Name</p>
            <p style="margin: 0; font-size: 20px; color: #111827; font-weight: 600;">${name}</p>
          </div>
          
          <div style="margin-bottom: 28px;">
            <p style="margin: 0 0 6px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Email Address</p>
            <a href="mailto:${email}" style="margin: 0; font-size: 18px; color: #000000; font-weight: 700; text-decoration: none; border-bottom: 2px solid #000000;">${email}</a>
          </div>
          
          <div style="margin-bottom: 32px;">
            <p style="margin: 0 0 6px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Subject</p>
            <p style="margin: 0; font-size: 18px; color: #111827;">${subject || 'New Portfolio Inquiry'}</p>
          </div>
          
          <!-- Message Block -->
          <div style="margin-top: 40px; padding-top: 40px; border-top: 1px solid #f3f4f6;">
            <p style="margin: 0 0 16px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Message</p>
            <div style="background-color: #fafafa; padding: 24px; border-radius: 12px; border: 1px solid #f3f4f6;">
              <p style="margin: 0; font-size: 16px; color: #374151; line-height: 1.8; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        </div>
        
        <!-- Footer -->
        <div style="background-color: #fafafa; padding: 24px; text-align: center; border-top: 1px solid #e5e7eb;">
          <p style="margin: 0; font-size: 12px; color: #9ca3af; font-weight: 500;">Sent securely via Nodemailer from your Portfolio.</p>
        </div>
      </div>
    `;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Sends the email to yourself
      replyTo: email, // If you click "reply", it replies to the person who filled the form
      subject: `Portfolio Contact: ${subject || 'New Message'} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`, // Fallback plain text
      html: htmlTemplate, // Premium HTML layout
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

// AI Chatbot Route for Local Dev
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

app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  const apiKey = process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY; // Let's use GROQ_API_KEY
  if (!apiKey) {
    return res.status(500).json({ success: false, message: 'GROQ_API_KEY is missing in .env' });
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
    res.status(200).json({ success: true, response: responseText });
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate response.' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Nodemailer server is running on http://localhost:${PORT}`);
});
