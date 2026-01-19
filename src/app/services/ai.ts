import OpenAI from 'openai';

export const OpenIaClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key',
});
