import { MOTIVATIONAL_QUOTES } from '../data/quotes';
import { getTodayDateString } from './dates';

export function getDailyQuote(lastQuoteDate: string, lastQuoteIndex: number): {
  quote: string;
  index: number;
  date: string;
} {
  const today = getTodayDateString();

  if (lastQuoteDate === today) {
    return {
      quote: MOTIVATIONAL_QUOTES[lastQuoteIndex] ?? MOTIVATIONAL_QUOTES[0],
      index: lastQuoteIndex,
      date: today,
    };
  }

  const nextIndex = (lastQuoteIndex + 1) % MOTIVATIONAL_QUOTES.length;
  return {
    quote: MOTIVATIONAL_QUOTES[nextIndex],
    index: nextIndex,
    date: today,
  };
}
