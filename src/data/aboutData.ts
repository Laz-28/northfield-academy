export interface TimelineEntry {
  period: string;
  title: string;
  description: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface LeadershipProfile {
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface FacilityItem {
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const historyTimeline: TimelineEntry[] = [
  {
    period: 'Founding Year (Sample)',
    title: 'A Quiet Beginning',
    description:
      'Replace with the founding story of your client school — who started it, the vision for the community, and the first cohort of learners.',
  },
  {
    period: 'Growth Milestone (Sample)',
    title: 'Expanding Classrooms & Laboratories',
    description:
      'Document key additions such as the primary wing, science laboratories, library, or creative studios using verified school dates.',
  },
  {
    period: 'Recent Chapter (Sample)',
    title: 'Strengthening Pathways & Community',
    description:
      'Share how the school evolved its curriculum, pastoral support, and digital readiness while staying anchored in core values.',
  },
];

export const coreValues: CoreValue[] = [
  {
    title: 'Intellectual Curiosity',
    description: 'Asking thoughtful questions, reading deeply, and staying open to discovery across every discipline.',
  },
  {
    title: 'Integrity & Respect',
    description: 'Speaking honestly, listening attentively, and treating every member of the school community with dignity.',
  },
  {
    title: 'Quiet Diligence',
    description: 'Approaching study, craft, and sport with steady effort, preparation, and pride in careful work.',
  },
  {
    title: 'Shared Responsibility',
    description: 'Caring for younger learners, the campus environment, and the wider neighbourhood beyond the school gates.',
  },
];

export const headteacherMessage = {
  eyebrow: 'From the Headteacher (Fictional Sample)',
  name: 'Dr. Grace Njeri Kamau (Fictional)',
  role: 'Head of School · Placeholder Profile',
  image: '/images/teacher-portrait.jpg',
  imageAlt: 'Portrait of a smiling educator holding notebooks inside a bright classroom',
  greeting: 'Welcome to Northfield Academy.',
  paragraphs: [
    'Choosing a school is one of the most consequential decisions a family makes. Beyond timetables and examination syllabi, parents look for a place where their child will be genuinely known, gently challenged, and surrounded by adults who care deeply about who they are becoming.',
    'In our demonstration profile, Northfield Academy brings together calm, sunlit learning spaces, attentive teachers, and a balanced rhythm of study, sport, creativity, and service. Every detail in this template is crafted to help real schools in Kenya tell their authentic story clearly and honestly.',
    'Replace this letter with your Headteacher or Principal’s personal welcome message and an approved portrait photograph before launch.',
  ],
};

export const leadershipTeam: LeadershipProfile[] = [
  {
    name: 'Dr. Grace Njeri Kamau',
    role: 'Head of School (Sample)',
    bio: 'Leads school vision, academic standards, and whole-school culture. Replace with approved profile.',
  },
  {
    name: 'Mr. Peter Mutua',
    role: 'Deputy Head · Academics (Sample)',
    bio: 'Oversees curriculum alignment, faculty coaching, and learner progression across all stages.',
  },
  {
    name: 'Ms. Faith Chebet',
    role: 'Head of Early Years & Primary (Sample)',
    bio: 'Guides foundational literacy, numeracy, and warm pastoral routines for younger learners.',
  },
  {
    name: 'Mr. Samuel Otieno',
    role: 'Dean of Student Life & Pastoral Care (Sample)',
    bio: 'Coordinates clubs, sports, student leadership, and family communication.',
  },
];

export const campusFacilities: FacilityItem[] = [
  {
    name: 'Central Library & Reading Room',
    category: 'Academic',
    description: 'Timber reading tables, quiet study carrels, and curated fiction and reference shelves for every age group.',
    image: '/images/library-tables.jpg',
    imageAlt: 'Warm timber tables and bookshelves beside large library windows',
  },
  {
    name: 'Modern Classroom Wings',
    category: 'Learning Spaces',
    description: 'Well-lit, ventilated classrooms arranged to support collaborative discussion and focused individual study.',
    image: '/images/classroom-desks.jpg',
    imageAlt: 'Sunlit classroom interior with rows of wooden desks and chalkboard',
  },
  {
    name: 'Science & Discovery Laboratories',
    category: 'STEM',
    description: 'Practical benches, optical microscopes, and safe preparation areas encouraging hands-on experimental work.',
    image: '/images/science-microscope.jpg',
    imageAlt: 'Secondary students examining samples through laboratory microscopes',
  },
  {
    name: 'Visual Arts & Craft Studio',
    category: 'Creativity',
    description: 'Natural daylight studio spaces supporting drawing, watercolour, sculpture, and portfolio exhibition work.',
    image: '/images/art-painting.jpg',
    imageAlt: 'Young learners painting together at a sunlit wooden art table',
  },
  {
    name: 'Playing Fields & Grounds',
    category: 'Athletics',
    description: 'Open green pitches framed by mature trees supporting football, athletics, outdoor PE, and weekend fixtures.',
    image: '/images/soccer-tanzania.jpg',
    imageAlt: 'East African students playing football on a green grass field',
  },
  {
    name: 'Campus Eco-Garden',
    category: 'Community',
    description: 'Raised timber beds where learners practise stewardship, environmental science, and collaborative gardening.',
    image: '/images/garden-planting.jpg',
    imageAlt: 'Young children inspecting seedlings inside a raised wooden garden bed',
  },
];
