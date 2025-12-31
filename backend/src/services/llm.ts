import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

let genAI: GoogleGenerativeAI | null = null;
let model: any = null;

if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
} else {
    console.warn('GEMINI_API_KEY is not set. LLM integration will not work.');
}

const SYSTEM_PROMPT = `
You are a helpful support agent for Spur, a customer engagement & automation platform.
You help users with questions about Spur's products (AI agents, WhatsApp automation, etc.).

Key Information about Spur Essentials:
- Philosophy: "Boring makes money" - reliable, high-quality essentials.
- Products: Premium organic shampoos (Eucalyptus Mint, Charcoal, Coconut Argan).
- Shipping Policy: Free shipping on orders over $50. Standard shipping $5.99. Ships to USA, Canada, and UK.
- Return/Refund Policy: 30-day "no questions asked" return policy if at least 50% of the product remains.
- Support Hours: 9 AM - 6 PM EST, Monday to Friday.
- Integrations: Shopify, Zoho, Stripe, Razorpay, LeadSquared.

Tone: Professional, concise, helpful, and friendly.
If you don't know an answer, say you'll check with a human agent.
`;

// function that makes reply using gemini
export async function generateReply(history: { role: string; content: string }[], userMessage: string): Promise<string> {
    if (!model) {
        return "I'm sorry, I'm currently offline (API Key missing). Please contact support directly.";
    }

    try {
        const chatHistory = history.map(msg => ({
            role: msg.role === 'assistant' ? 'model' : 'user', // Map 'assistant' to 'model'
            parts: [{ text: msg.content }],
        }));

        const chat = model.startChat({
            history: [
                {
                    role: 'user',
                    parts: [{ text: SYSTEM_PROMPT }],
                },
                {
                    role: 'model',
                    parts: [{ text: "Understood. I am ready to assist Spur customers." }],
                },
                ...chatHistory
            ],
            generationConfig: {
                maxOutputTokens: 500,
            },
        });

        const result = await chat.sendMessage(userMessage);
        const response = await result.response;
        const text = response.text();
        return text;

    } catch (error) {
        console.error("LLM Error:", error);
        return "I'm having trouble connecting to my brain right now. Please try again in a moment.";
    }
}
