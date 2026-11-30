export type EnquiryType = 'general' | 'partnership' | 'volunteer' | 'safeguarding';

export interface ContactEnquiryInput {
  name: string;
  email: string;
  phone?: string;
  enquiry_type: EnquiryType;
  subject: string;
  message: string;
}

export interface VolunteerApplicationInput {
  full_name: string;
  email: string;
  phone?: string;
  location: string;
  skills?: string;
  interests: string;
  availability: string;
  motivation: string;
}

export interface DonationPledgeInput {
  donor_name: string;
  email: string;
  amount: number;
  currency: string;
  frequency: 'one_time' | 'monthly';
  purpose?: string;
  status: 'pledged';
}

export interface Activity {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string[];
  image: string;
  gallery: string[];
  featured?: boolean;
}

export const OFFICIAL_SITE = 'https://manaiempowermentfoundation.org';
export const IMG = (name: string) => `${OFFICIAL_SITE}/img/${name}`;
export const UPLOAD = (hash: string, thumb = false) =>
  `${OFFICIAL_SITE}/uploads/2026/10/${hash}_t.jpg`;

export const CONTACT = {
  whatsapp: 'https://wa.me/2349015125743?text=Hello%20Manai%20Foundation%2C',
  whatsappDisplay: '+234 901 512 5743',
  email: 'contact@manaifoundation.org',
  phone: '+234 913 301 9228',
};

export const VALUES = [
  {
    name: 'Dignity',
    quote: 'People come first. Always.',
    text: 'We meet people with respect, care and an unwavering belief in their worth.',
  },
  {
    name: 'Integrity',
    quote: 'We do the work with honesty and accountability.',
    text: 'Trust is earned in every interaction — with communities, partners and supporters.',
  },
  {
    name: 'Inclusion',
    quote: 'Every voice has a place in the room.',
    text: 'Communities hold deep knowledge about the futures they want, and every voice shapes it.',
  },
  {
    name: 'Possibility',
    quote: 'We look for what can grow.',
    text: 'We look for what can grow, and create the conditions for it to take root.',
  },
  {
    name: 'Partnership',
    quote: 'Progress is shared work.',
    text: 'We work with communities, not around them, because progress is shared work.',
  },
];

export interface Objective {
  number: number;
  title: string;
  text: string;
}

export const AIMS_AND_OBJECTIVES: Objective[] = [
  {
    number: 1,
    title: 'Youth & Women Empowerment',
    text: 'To build self-reliant youths, women (orphans and widows) through empowerment, skills development and training opportunities.',
  },
  {
    number: 2,
    title: 'General Humanitarian Aid',
    text: 'To provide general humanitarian aid.',
  },
  {
    number: 3,
    title: 'Peace & Social Unity',
    text: 'To advocate for peace and unity amongst the people of the society.',
  },
  {
    number: 4,
    title: 'Poverty Alleviation & Social Welfare',
    text: 'Poverty alleviation, supporting human welfare and encouraging social responsibility.',
  },
  {
    number: 5,
    title: 'Girl Child Education',
    text: 'To reach out, support and encourage the girl child education through tertiary institution.',
  },
  {
    number: 6,
    title: 'Collaborative Partnerships',
    text: 'To partner and work with Individuals, Group, and public or private organizations committed to our cause and goals with similar aspirations.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Executive Leadership',
    role: 'Founder & Board of Trustees',
    bio: 'Guiding the foundation’s vision, governance, and strategic dedication to sustainable community empowerment and social inclusion.',
    image: IMG('img(1).jpg'),
  },
  {
    id: '2',
    name: 'Program Manager',
    role: 'Head of Programs & Partnerships',
    bio: 'Oversees community initiatives, vocational training design, and development collaborations including International Labour Organization (ILO) workshops.',
    image: IMG('img(3).jpg'),
  },
  {
    id: '3',
    name: 'Project Manager',
    role: 'Field Operations & Community Outreach',
    bio: 'Leads on-ground community listening visits, beneficiary enrollment, household support, and grassroots engagement.',
    image: IMG('img(2).jpg'),
  },
  {
    id: '4',
    name: 'Finance & Admin Manager',
    role: 'Financial Governance & Administration',
    bio: 'Ensures strict financial accountability, donor transparency, regulatory compliance, and institutional integrity.',
    image: IMG('contact.jpg'),
  },
];

export const ACTIVITIES: Activity[] = [
  {
    slug: 'financial-education-workshop',
    title: 'Financial education workshop',
    category: 'Capacity building',
    summary:
      'A Manai staff member represented the organisation at an ILO workshop on financial education in Abuja.',
    body: [
      'A Manai staff member represented the organisation at an International Labour Organization (ILO) workshop on financial education held in Abuja.',
      'Participation in workshops of this kind strengthens the foundation’s ability to bring practical financial knowledge back to the households and communities we serve.',
    ],
    image: UPLOAD('ffc8645d61d64fee'),
    gallery: [UPLOAD('ffc8645d61d64fee')],
    featured: true,
  },
  {
    slug: 'meeting-our-communities',
    title: 'Meeting our communities',
    category: 'Community outreach',
    summary:
      'We visited the two communities where we work to introduce Manai, share the goodwill we intend to bring and seek their support and cooperation, including the disbursement of their cards.',
    body: [
      'We visited the two communities where we work to introduce Manai, share the goodwill we intend to bring and seek their support and cooperation, including the disbursement of their cards.',
      'These early conversations matter most: listening first is how every Manai initiative begins, and the foundation is grateful for the warm welcome received in both communities.',
    ],
    image: UPLOAD('527546e31815d0c6'),
    gallery: [
      UPLOAD('527546e31815d0c6'),
      UPLOAD('07e706d34cfb2a9a'),
      UPLOAD('d8dce8dffce22c51'),
      UPLOAD('26d9ca61b735184b'),
      UPLOAD('f5b0187fd2890230'),
      UPLOAD('44ae1cf79ddd03e6'),
    ],
    featured: true,
  },
  {
    slug: 'screening-exercise',
    title: 'Screening exercise',
    category: 'Partnership',
    summary:
      'ILO sent consultants from Abuja to our office as part of the screening exercise.',
    body: [
      'The International Labour Organization (ILO) sent consultants from Abuja to our office as part of the screening exercise.',
      'This visit reflects the foundation’s growing collaboration with international development partners committed to decent work and community empowerment.',
    ],
    image: UPLOAD('0e1bc92282ef445d'),
    gallery: [UPLOAD('0e1bc92282ef445d')],
    featured: true,
  },
  {
    slug: 'selected-for-the-workshop',
    title: 'Selected for the workshop',
    category: 'Capacity building',
    summary:
      'After being selected, Manai was asked to bring four staff members to the workshop in Abuja: the Program Manager, Project Manager, Admin and Finance Manager.',
    body: [
      'After being selected, Manai was asked to bring four staff members to the workshop in Abuja: the Program Manager, Project Manager, Admin and Finance Manager.',
      'Investing in staff capacity ensures the foundation’s programmes are run with professionalism and accountability.',
    ],
    image: UPLOAD('7137fa29f2b49882'),
    gallery: [UPLOAD('7137fa29f2b49882')],
  },
];

export const FOCUS_AREAS = [
  {
    title: 'Community outreach',
    text: 'Listening visits, community engagement and cooperation-building in the communities where we work.',
    image: IMG('img(2).jpg'),
  },
  {
    title: 'Support & empowerment',
    text: 'Practical support, shared knowledge and household empowerment that turns potential into possibility.',
    image: IMG('img(1).jpg'),
  },
  {
    title: 'Capacity & partnership',
    text: 'Staff development and collaboration with partners such as the ILO for lasting social change.',
    image: IMG('img(3).jpg'),
  },
];
