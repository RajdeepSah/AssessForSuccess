// Wellness & Recovery services, in the client's own terms (client conversation, whiteboard, and checklist answers).

export const recoveryServices = [
  {
    slug: 'assessments',
    title: 'Assessments',
    href: '/wellness-recovery/assessments/',
    icon: 'ClipboardCheck',
    summary:
      'Mental health and substance use assessments, in person or by video, including court-ordered assessments for DUI, drug possession, and criminal damage cases.',
  },
  {
    slug: 'treatment',
    title: 'Treatment',
    href: '/wellness-recovery/treatment/',
    icon: 'MessagesSquare',
    summary:
      'Individual and group therapy for mental health and substance use disorders, at Level I (outpatient) and Level II (intensive outpatient).',
  },
  {
    slug: 'education',
    title: 'Education',
    href: '/wellness-recovery/education/',
    icon: 'BookOpen',
    summary: '8-hour alcohol and drug education that qualifies as ADIS, and anger management.',
  },
] as const;
