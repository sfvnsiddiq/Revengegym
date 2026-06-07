import { format, formatDistanceToNow, parseISO } from 'date-fns';

export function formatDate(date: string): string {
  return format(parseISO(date), 'MMM d, yyyy');
}

export function formatDateShort(date: string): string {
  return format(parseISO(date), 'MMM d');
}

export function formatTimeAgo(date: string): string {
  return formatDistanceToNow(parseISO(date), { addSuffix: true });
}

export function getTodayISO(): string {
  return new Date().toISOString();
}

export function getTodayDateString(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
