export interface NavLink {
  href: string;
  label: string;
  children?: NavLink[];
}

export const recoveryLinks: NavLink[] = [
  { href: '/wellness-recovery/assessments/', label: 'Assessments' },
  { href: '/wellness-recovery/treatment/', label: 'Treatment' },
  { href: '/wellness-recovery/education/', label: 'Education' },
];

export const mainNav: NavLink[] = [
  { href: '/wellness-recovery/', label: 'Wellness & Recovery', children: recoveryLinks },
  { href: '/sports/', label: 'A4S Sports' },
  { href: '/referrals/', label: 'Courts & Referrals' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
