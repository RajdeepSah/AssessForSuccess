// Business facts used across the site and in structured data.
// Sources: the contact details published on the previous a4stopeka.com site (read Nov 25, 2026), and the
// client's written checklist answers (Dec 13, 2026) for hours, online booking, licensing, and years of service.
// Change them here only — every page, the footer and the JSON-LD read from this file.

export const site = {
  name: 'Assess for Success',
  url: 'https://a4stopeka.com',
  phone: {
    display: '(785) 338-8900',
    href: 'tel:+17853388900',
    schema: '+1-785-338-8900',
  },
  fax: {
    display: '(785) 338-8907',
    schema: '+1-785-338-8907',
  },
  email: 'emailus@a4stopeka.com',
  /** Online booking. Linked rather than embedded, so no third-party script loads on the site. */
  bookingUrl: 'https://calendly.com/a4stopeka',
  address: {
    street: '220 SW 33rd St. B101',
    city: 'Topeka',
    region: 'KS',
    postalCode: '66611',
  },
  hours: {
    days: 'Monday–Friday',
    time: '8 AM–5 PM',
    zone: 'Central Time',
    short: 'Mon–Fri, 8 AM–5 PM',
    schema: {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
  },
  servingSince: 2013,
  licensing: {
    body: 'Kansas Department for Aging and Disability Services',
    abbr: 'KDADS',
    programs: [
      'Early intervention/interim services',
      'Outpatient',
      'Intensive outpatient',
      'Counseling treatment',
      'Alcohol and drug assessment and referral',
    ],
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=220%20SW%2033rd%20St%20B101%2C%20Topeka%2C%20KS%2066611',
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
