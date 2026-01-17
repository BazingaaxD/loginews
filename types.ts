export enum NewsCategory {
  AIR = 'Air Freight',
  MARINE = 'Marine',
  RAIL = 'Rail',
  SURFACE = 'Surface Transport',
  TECH = 'Technology',
  SCM = 'Supply Chain'
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  category: NewsCategory;
  author: string;
  timestamp: string;
  imageUrl: string;
  isFlash?: boolean;
}

export interface MarketStat {
  name: string;
  value: number;
  change: number; // percentage
  trend: 'up' | 'down' | 'neutral';
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  posted: string;
}

export interface EventItem {
  id: string;
  name: string;
  date: string;
  location: string;
  type: 'Seminar' | 'Exhibition' | 'Fair';
}
