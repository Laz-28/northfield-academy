export interface PillarItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface LifeHighlight {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  layout: 'wide' | 'tall' | 'standard';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  placeholderTag: string;
}

export const educationalPillars: PillarItem[] = [
  {
    number: '01',
    title: 'Academic Excellence',
    subtitle: 'Depth over memorisation',
    description:
      'Small, purposeful classrooms invite learners to question deeply, read widely, and build lasting mastery across languages, mathematics, sciences, and humanities.',
    image: '/images/library-students.jpg',
    imageAlt: 'Students studying thoughtfully at a warm wooden table inside a quiet school library',
  },
  {
    number: '02',
    title: 'Character & Leadership',
    subtitle: 'Principled, steady citizens',
    description:
      'Through daily mentorship, collaborative responsibility, and service to the wider community, learners practise integrity, empathy, and quiet courage.',
    image: '/images/teacher-pupil.jpg',
    imageAlt: 'An attentive educator guiding learners at a classroom whiteboard',
  },
  {
    number: '03',
    title: 'Creativity & Discovery',
    subtitle: 'Making, expression, wonder',
    description:
      'Studio arts, music, design, and scientific inquiry sit at the heart of school life — giving every student room to discover how they think and create.',
    image: '/images/art-easels.jpg',
    imageAlt: 'Young learners painting watercolors with calm focus beside natural daylight windows',
  },
];

export const schoolLifeHighlights: LifeHighlight[] = [
  {
    id: 'sports',
    category: 'Sports',
    title: 'Athletics & Outdoor Play',
    description:
      'Teamwork, resilience, and daily movement across field games, athletics, and structured physical education.',
    image: '/images/soccer-alt.jpg',
    imageAlt: 'Students playing football on a sunlit green grass pitch in the morning',
    layout: 'wide',
  },
  {
    id: 'arts',
    category: 'Arts & Creativity',
    title: 'Visual Arts & Craft Studios',
    description: 'Studio sessions encouraging observation, colour, composition, and confident personal expression.',
    image: '/images/art-crafts.jpg',
    imageAlt: 'Students drawing and sketching at wooden easels inside an airy art classroom',
    layout: 'tall',
  },
  {
    id: 'stem',
    category: 'Science & Technology',
    title: 'Digital Learning & Inquiry',
    description: 'Guided computing, research skills, and responsible technology use woven across subject areas.',
    image: '/images/library-group.jpg',
    imageAlt: 'Secondary learners researching together on laptops in a calm library space',
    layout: 'standard',
  },
  {
    id: 'clubs',
    category: 'Clubs & Societies',
    title: 'Reading & Debate Societies',
    description: 'Quiet library hours, literary circles, and student-led clubs that broaden perspectives beyond exams.',
    image: '/images/library-shelves.jpg',
    imageAlt: 'A student browsing books along tall library shelves',
    layout: 'standard',
  },
  {
    id: 'community',
    category: 'Community Activities',
    title: 'Stewardship & Eco-Garden',
    description: 'Hands-on tree planting, kitchen gardening, and community outreach nurturing respect for the environment.',
    image: '/images/community-planting.jpg',
    imageAlt: 'A young volunteer carefully planting a sapling in green woodland soil',
    layout: 'standard',
  },
];

export const testimonials: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'From our very first morning tour, the calm atmosphere stood out. Our children come home talking about what they questioned and built — not just what they were told to memorise.',
    author: 'Wanjiku Mwangi (Fictional)',
    role: 'Parent of Primary & Early Years Learners · Sample',
    placeholderTag: 'Fictional Placeholder Testimonial',
  },
  {
    id: 't2',
    quote:
      'Teachers here notice the quiet learners as much as the outspoken ones. I felt supported to try new subjects, speak during debate club, and prepare thoughtfully for my next step.',
    author: 'Daniel Ochieng (Fictional)',
    role: 'Senior School Student Representative · Sample',
    placeholderTag: 'Fictional Placeholder Testimonial',
  },
  {
    id: 't3',
    quote:
      'Communication with home is steady, respectful, and clear. Knowing the educators personally has given our family real peace of mind through every school transition.',
    author: 'Amina Hassan (Fictional)',
    role: 'Parent of Junior Secondary Learner · Sample',
    placeholderTag: 'Fictional Placeholder Testimonial',
  },
];

export const demoSnapshotItems = [
  { label: 'Class Size Target', value: 'Replace', note: 'e.g. Max 22 per class (sample slot)' },
  { label: 'Teacher–Learner Ratio', value: 'Replace', note: 'Insert verified ratio from school' },
  { label: 'Co-Curricular Clubs', value: 'Replace', note: 'List active clubs & societies' },
  { label: 'School Grounds', value: 'Replace', note: 'e.g. Campus acreage / facilities' },
];
