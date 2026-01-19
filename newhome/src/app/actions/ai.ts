'use server';

import { AIModel, Completion } from '@/interfaces';
import { OpenIaClient } from '../services';

const aiModel: AIModel = 'gpt-4o-mini';

export const askToAI = async (prompt: string, systemMessages: string[]) => {
  const systemCompletions: Completion[] = systemMessages.map(content => ({
    role: 'system',
    content,
  }));

  const messages: Completion[] = [
    ...systemCompletions,
    {
      role: 'user',
      content: prompt,
    },
  ];

  const response = await OpenIaClient.chat.completions.create({
    messages,
    model: aiModel,
    n: 1,
  });

  const content = response?.choices?.[0]?.message?.content?.trim() as string;
  const id = response?.id;

  return {
    id,
    content,
  };
};
