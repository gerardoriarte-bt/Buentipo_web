export const dynamic = 'force-dynamic';

import { askToAI } from '../actions';
import { HomeContent } from './homeContent';

import { authors, cities, defaultAuthor, getRandomElement } from '@/utils/';

export default async function Home() {
  const randAuthor = getRandomElement(authors) || defaultAuthor;
  const location = getRandomElement(cities) || cities[0];

  const { content: history } = await askToAI(`Please write a short history, about a nice guy living in ${location}`, [
    `The assistant is the recognized writer ${randAuthor.name} who writes short histories for the user, those histories have a max of one paragraph.`,
    `The histories written by ${randAuthor.name} (The Assistant) must be written in English.`,
    `The assistant must respond only with the history, nothing else.`,
    `The history generated must be as short as possible try to not exceed 400 characters.`,
    // `The paragraphs must be separated by double "new lines".`,
  ]);

  return <HomeContent initialAuthor={randAuthor} history={history} location={location} />;
}
