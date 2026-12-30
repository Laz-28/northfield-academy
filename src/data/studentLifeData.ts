import type { GalleryItem } from '../components/ui/Lightbox';

export interface LifeSection {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const studentLifeSections: LifeSection[] = [
  {
    id: 'sports',
    eyebrow: 'Physical Education',
    title: 'Sports & Outdoor Vitality',
    description:
      'Sport teaches discipline, sportsmanship, and joyful resilience. Learners take part in weekly physical education alongside seasonal team practices and friendly inter-school fixtures.',
    highlights: [
      'Football (soccer) and athletics programmes across age divisions',
      'Age-appropriate coordination, swimming, and cooperative games',
      'Emphasis on teamwork, fair play, and healthy lifelong habits',
    ],
    image: '/images/soccer-alt.jpg',
    imageAlt: 'Students practising football on a sunlit green pitch in the morning',
  },
  {
    id: 'arts',
    eyebrow: 'Creative Expression',
    title: 'Arts, Craft & Performance',
    description:
      'Visual art, music, and drama are treated as vital ways of seeing and understanding the world. Students explore materials, rehearse together, and share work during calm seasonal showcases.',
    highlights: [
      'Studio drawing, watercolour, mixed media, and observational sketching',
      'Choir rehearsals, acoustic ensemble practice, and expressive drama',
      'Annual exhibition celebrating progress across every learner’s portfolio',
    ],
    image: '/images/art-painting.jpg',
    imageAlt: 'Young learners painting together in linen aprons inside an art studio',
  },
  {
    id: 'clubs',
    eyebrow: 'Beyond Lessons',
    title: 'Clubs, Societies & Service',
    description:
      'Afternoons invite students to pursue quiet passions and practical stewardship — from environmental gardening and book circles to coding workshops and debate.',
    highlights: [
      'Eco-garden & tree-planting stewardship club',
      'Debate, public speaking, and school editorial society',
      'Digital makerspace, chess, and reading mentors',
    ],
    image: '/images/garden-planting.jpg',
    imageAlt: 'Primary children tending plants inside a raised wooden garden bed',
  },
  {
    id: 'leadership',
    eyebrow: 'Voice & Responsibility',
    title: 'Student Leadership',
    description:
      'Leadership at Northfield is quiet, service-oriented, and shared. Older students welcome new families, assist younger readers, and contribute ideas through elected class councils.',
    highlights: [
      'Class representatives meeting regularly with pastoral staff',
      'Reading buddies pairing upper primary and early years learners',
      'Community outreach planning led with faculty mentorship',
    ],
    image: '/images/library-shelves.jpg',
    imageAlt: 'Student leader selecting reference books in the school library',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    src: '/images/hero-campus-new.jpg',
    alt: 'Main academic building surrounded by sunlit lawns and mature trees',
    caption: 'Morning light across the main campus lawn (Sample Photography)',
    category: 'Campus',
  },
  {
    id: 'g2',
    src: '/images/early-years-room.jpg',
    alt: 'Two young girls playing thoughtfully with wooden blocks in an early years room',
    caption: 'Guided play and early numeracy in the Pre-Primary room',
    category: 'Early Years',
  },
  {
    id: 'g3',
    src: '/images/art-crafts.jpg',
    alt: 'Students drawing at wooden studio easels',
    caption: 'Observational sketching session in the visual arts studio',
    category: 'Arts',
  },
  {
    id: 'g4',
    src: '/images/science-microscope.jpg',
    alt: 'Secondary students examining slides through optical microscopes',
    caption: 'Practical biology investigation in the senior science lab',
    category: 'STEM',
  },
  {
    id: 'g5',
    src: '/images/soccer-tanzania.jpg',
    alt: 'East African students playing a lively football match on a grassy field',
    caption: 'Afternoon football practice on the lower green pitch',
    category: 'Sports',
  },
  {
    id: 'g6',
    src: '/images/library-study.jpg',
    alt: 'Focused student studying at a wooden desk in a quiet library',
    caption: 'Quiet independent study hours in the senior library',
    category: 'Academics',
  },
  {
    id: 'g7',
    src: '/images/community-planting.jpg',
    alt: 'Young volunteer planting a tree seedling in lush woodland soil',
    caption: 'Annual indigenous tree-planting day with students and families',
    category: 'Community',
  },
  {
    id: 'g8',
    src: '/images/campus-hero.jpg',
    alt: 'Columned school hall viewed across a green quadrangle',
    caption: 'Quiet walk across the quadrangle between lessons',
    category: 'Campus',
  },
  {
    id: 'g9',
    src: '/images/library-group.jpg',
    alt: 'Students researching collaboratively on laptops in the library',
    caption: 'Guided digital research and project preparation',
    category: 'STEM',
  },
];
