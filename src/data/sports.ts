// A4S Sports content, from the client's checklist answers (Dec 13, 2026).
// Photos are generated placeholders (see src/assets/sports/README.md) until real team photos exist.
import basketball from '../assets/sports/basketball.jpg';
import flagFootball from '../assets/sports/flag-football.jpg';
import soccer from '../assets/sports/soccer.jpg';
import volleyball from '../assets/sports/volleyball.jpg';

export const grades = 'Grades 3–8';

/**
 * Sports with a photo tile on /sports/. `note` covers divisions and leagues; `seasons` is how the
 * client described when each one typically runs.
 */
export const sports = [
  {
    id: 'basketball',
    name: 'Basketball',
    image: basketball,
    note: 'Competitive and recreational divisions, grades 3–8',
    seasons: ['Session 1: late October–December', 'Session 2: starts in January', 'Summer tournament leagues: June–early August'],
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    image: volleyball,
    note: 'Divisions from 3rd/4th through 7th/8th grade',
    seasons: ['Winter 1: fall and early winter', 'Winter 2: starts in January'],
  },
  {
    id: 'football',
    name: 'Football / flag football',
    image: flagFootball,
    note: 'Recreational leagues for grades 3–8 (NKFL divisions)',
    seasons: ['Spring and fall'],
  },
  {
    id: 'soccer',
    name: 'Soccer',
    image: soccer,
    note: 'Outdoor recreational leagues (MEGA Soccer, ages 8–12)',
    seasons: ['Spring and fall'],
  },
] as const;

/** Offered seasonally, without a photo tile. */
export const seasonalSports = [
  { id: 'baseball-softball', name: 'Baseball / softball' },
  { id: 'sports-camp', name: 'Sports camps' },
] as const;

export const programs = [
  {
    id: 'team',
    anchor: 'teams',
    title: 'Teams',
    icon: 'Users',
    summary: 'Sign your child up for a team.',
    fact: { label: 'Coaching', value: 'Teams are coached by qualified coaches.' },
    cta: 'Register for a team',
  },
  {
    id: 'training',
    anchor: 'training',
    title: 'One-on-one training',
    icon: 'Target',
    summary: 'Training with a qualified trainer.',
    fact: { label: 'Focus', value: "Your child's sport, or speed, strength, and agility." },
    cta: 'Register for training',
  },
  {
    id: 'mentoring',
    anchor: 'mentoring',
    title: 'Mentoring',
    icon: 'Handshake',
    summary: 'Mentoring includes an individualized success plan.',
    fact: { label: 'Goals for', value: 'Academics, mental health, and behavior.' },
    cta: 'Ask about mentoring',
  },
] as const;

export interface Season {
  sport: string;
  label: string; // e.g. "Session 2 starts January 12" — only add once the client confirms real dates
  details?: string;
}

/**
 * Upcoming seasons or sessions with real dates. Keep this empty until the client confirms them:
 * the "Coming up" section on /sports/ only renders when this list has entries.
 */
export const seasons: Season[] = [];
