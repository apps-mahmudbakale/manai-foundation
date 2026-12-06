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

const TEAM_ROLE_ORDER: Array<{ rank: number; test: RegExp }> = [
  { rank: 1, test: /\b(ed|executive\s+director)\b/i },
  { rank: 2, test: /director\s+of\s+projects?/i },
  { rank: 3, test: /projects?\s+manager/i },
  { rank: 4, test: /(head\s+of\s+administration|admin(?:istration)?\s+officer)/i },
  { rank: 5, test: /(head\s+of\s+(?:account\s*\/\s*)?finance|finance)/i },
  { rank: 6, test: /head\s+of\s+media/i },
  { rank: 7, test: /(head\s+of\s+human\s+resources|\bhr\b)/i },
];

export function getTeamRoleRank(role: string): number {
  const match = TEAM_ROLE_ORDER.find((entry) => entry.test.test(role));
  return match ? match.rank : 8;
}

export function sortTeamMembers<T extends { role: string }>(members: T[]): T[] {
  return members
    .map((member, index) => ({ member, index, rank: getTeamRoleRank(member.role) }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((item) => item.member);
}

export const TEAM_MEMBERS: TeamMember[] = sortTeamMembers([
  {
    id: '4',
    name: 'Tabitha Joseph',
    role: 'Head of Account / Finance',
    bio: 'Bsc.Ed Business Education, M.Tech Entrepreneurship. Lecturer, Niger State College of Education, Minna, Nigeria.',
    image: '/images/team/tabitha-joseph.jpg',
  },
  {
    id: '5',
    name: 'Khadijah Saidu Jagaba',
    role: 'Admin Officer',
    bio: 'Bayero University, Kano; M.Sc. in view, Kaduna State University. Lecturer, Fati Lami Institute for Legal and Administrative Studies, Minna, Niger State, Nigeria.',
    image: '/images/team/khadijah-saidu-jagaba.jpg',
  },
  {
    id: '6',
    name: 'Ahmed Sarki',
    role: 'Public Relations Officer',
    bio: 'B.Sc. in view, International Relations and Diplomacy, Global Wealth University, Togo.',
    image: '/images/team/ahmed-sarki.jpg',
  },
  {
    id: '7',
    name: 'Nathaniel Garba',
    role: 'Cinematographer',
    bio: 'Film & TV Productions, Media & Technology Institute Ghana (MTIG).',
    image: '/images/team/nathaniel-garba.jpg',
  },
]);

export const ACTIVITIES: Activity[] = [
  {
    slug: 'childrens-day-education-support',
    title: "International Children's Day & learning kit distribution",
    category: 'Education & Child Welfare',
    summary:
      'Celebrating Children’s Day with community children while distributing branded Manai Support and Empowerment Foundation exercise books and learning gift packs.',
    body: [
      'To mark International Children’s Day, our team gathered with children and caregivers in the community to celebrate their potential and provide practical school support.',
      'Each child received branded Manai Support and Empowerment Foundation exercise books and curated learning gift packs designed to encourage classroom attendance and relieve financial pressure on households.',
      'Events like this reinforce our core belief: when communities and families are supported early, children stay in school and thrive.',
    ],
    image: '/images/field/childrens-day-books.jpg',
    gallery: [
      '/images/field/childrens-day-books.jpg',
      '/images/field/childrens-day-group.jpg',
      '/images/field/childrens-day-gifts.jpg',
      '/images/field/childrens-day-prep.jpg',
    ],
    featured: true,
  },
  {
    slug: 'cclmc-community-outreach',
    title: 'Community Child Labour Monitoring Committee (CCLMC) outreach',
    category: 'Elimination of Child Labour',
    summary:
      'Working alongside Community Child Labour Monitoring Committees (CCLMC) and the International Labour Organization (ILO) to eliminate child labour in artisanal mining, cocoa farms, and child trafficking.',
    body: [
      'In partnership with the International Labour Organization (ILO) ACCEL Africa initiative, Manai Support and Empowerment Foundation joined Community Child Labour Monitoring Committee (CCLMC) members for grassroots outreach and sensitization.',
      'Our engagement with the ILO is focused squarely on the elimination of child labour in our society — addressing high-risk sectors including artisanal mining, cocoa farms, and child trafficking.',
      'Community-led monitoring committees play a vital role in identifying at-risk children, engaging parents and local leaders, and connecting families to safe educational and livelihood alternatives.',
    ],
    image: '/images/field/cclmc-outreach-1.jpg',
    gallery: [
      '/images/field/cclmc-outreach-1.jpg',
      '/images/field/cclmc-outreach-2.jpg',
    ],
    featured: true,
  },
  {
    slug: 'red-card-to-child-labour-dialogue',
    title: 'Red Card to Child Labour community dialogue',
    category: 'Elimination of Child Labour',
    summary:
      'Convening community leaders, women representatives, and ILO partners to eliminate child labour in artisanal mining, cocoa farms, and child trafficking.',
    body: [
      'Manai Support and Empowerment Foundation participated in a community stakeholder dialogue under the Red Card to Child Labour campaign alongside International Labour Organization (ILO) and ACCEL Africa partners.',
      'Together with traditional leaders, caregivers, and community advocates, we reinforced a zero-tolerance stance toward child labour in artisanal mining, cocoa farms, and child trafficking — keeping children in school and out of hazardous work.',
    ],
    image: '/images/field/red-card-dialogue-1.jpg',
    gallery: [
      '/images/field/red-card-dialogue-1.jpg',
      '/images/field/red-card-dialogue-2.jpg',
    ],
    featured: true,
  },
  {
    slug: 'stakeholder-empowerment-workshop',
    title: 'Multi-stakeholder empowerment & capacity workshop',
    category: 'Partnership',
    summary:
      'Collaborating with partner organisations and community representatives in a joint workshop on community empowerment, child protection, and climate resilience.',
    body: [
      'Our team joined fellow practitioners, community advocates, and institutional partners for a multi-stakeholder workshop focused on strengthening grassroots delivery, household empowerment, and climate-resilient livelihoods.',
      'Shared learning across partner organisations helps Manai Support and Empowerment Foundation scale effective, community-driven programmes.',
    ],
    image: '/images/field/stakeholder-group.jpg',
    gallery: [
      '/images/field/stakeholder-group.jpg',
      '/images/field/stakeholder-team.jpg',
    ],
  },
  {
    slug: 'ilo-child-labour-elimination-workshop',
    title: 'ILO workshop on the elimination of child labour',
    category: 'Elimination of Child Labour',
    summary:
      'A Manai staff member represented the organisation at an International Labour Organization (ILO) workshop in Abuja dedicated to eliminating child labour in artisanal mining, cocoa farms, and child trafficking.',
    body: [
      'A Manai staff member represented the organisation at an International Labour Organization (ILO) workshop held in Abuja focused on the elimination of child labour across our society.',
      'Every engagement with the ILO strengthens our frontline capacity to combat child labour in artisanal mining, cocoa farms, and child trafficking, while supporting vulnerable families with safe alternatives.',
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
      'We visited the two communities where we work to introduce Manai, listen to local priorities, and build cooperation around child protection, climate resilience, and community support.',
    body: [
      'We visited the two communities where we work to introduce Manai, share the goodwill we intend to bring, and seek their support and cooperation — including community outreach and card disbursement.',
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
    title: 'ILO partnership screening exercise',
    category: 'Elimination of Child Labour',
    summary:
      'ILO consultants from Abuja visited our office for a screening exercise ahead of joint programmes to eliminate child labour in artisanal mining, cocoa farms, and child trafficking.',
    body: [
      'The International Labour Organization (ILO) sent consultants from Abuja to our office as part of the screening exercise for child labour elimination initiatives.',
      'This collaboration reflects the foundation’s commitment to working with the ILO to eliminate child labour in artisanal mining, cocoa farms, child trafficking, and across our society.',
    ],
    image: UPLOAD('0e1bc92282ef445d'),
    gallery: [UPLOAD('0e1bc92282ef445d')],
    featured: true,
  },
  {
    slug: 'selected-for-the-workshop',
    title: 'Selected for the ILO child labour elimination workshop',
    category: 'Elimination of Child Labour',
    summary:
      'After being selected, Manai sent four staff members to the ILO workshop in Abuja on eliminating child labour in our society.',
    body: [
      'After being selected, Manai was asked to bring four staff members to the ILO workshop in Abuja: the Program Manager, Project Manager, Admin and Finance Manager.',
      'Investing in staff readiness ensures our ILO-aligned programmes to eliminate child labour in artisanal mining, cocoa farms, and child trafficking are delivered with accountability and care.',
    ],
    image: UPLOAD('7137fa29f2b49882'),
    gallery: [UPLOAD('7137fa29f2b49882')],
  },
];

export const FOCUS_AREAS = [
  {
    title: 'Elimination of child labour (ILO)',
    text: 'Partnering with the International Labour Organization (ILO) to eliminate child labour in artisanal mining, cocoa farms, and child trafficking across our society.',
    image: '/images/field/cclmc-outreach-1.jpg',
  },
  {
    title: 'Climate action & climate change',
    text: 'Advancing community climate action, environmental stewardship, and resilience to help vulnerable households adapt to climate change.',
    image: IMG('img(2).jpg'),
  },
  {
    title: 'Community support & empowerment',
    text: 'Listening visits, youth and women empowerment, girl-child education, and practical household support that turns potential into possibility.',
    image: IMG('img(1).jpg'),
  },
];
