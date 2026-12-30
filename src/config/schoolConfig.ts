export interface EducationalLevel {
  id: string;
  label: string;
  ageRange: string;
  grades: string;
  summary: string;
  image: string;
  imageAlt: string;
  curriculumNote: string;
  highlights: string[];
  link: string;
}

export interface CurriculumOption {
  id: string;
  name: string;
  shortLabel: string;
  overview: string;
  pathways: string[];
  assessmentApproach: string;
}

export interface SchoolConfig {
  /** Core identity */
  name: string;
  shortName: string;
  monogram: string;
  tagline: string;
  foundedLabel: string;
  demoNotice: string;
  /** Optional image path to replace the built-in geometric crest SVG */
  logoImageUrl: string | null;

  /** Theme colors (injected onto document root so one edit re-themes the entire site) */
  colors: {
    primary: string;
    primaryDark: string;
    surface: string;
    surfaceAlt: string;
    sage: string;
    accent: string;
    accentText: string;
    ink: string;
    inkMuted: string;
    rule: string;
  };

  /** Contact & Location (fictional placeholders for demo) */
  contact: {
    addressLine1: string;
    addressLine2: string;
    city: string;
    country: string;
    phoneDisplay: string;
    phoneHref: string;
    admissionsEmail: string;
    generalEmail: string;
    whatsappNumber: string; // digits only for wa.me link
    officeHours: string;
    mapCoordinatesLabel: string;
  };

  /** Utility bar links for existing parents */
  parentResources: Array<{ label: string; to: string }>;

  /** Social media links (placeholder URLs) */
  social: Array<{ platform: 'Instagram' | 'Facebook' | 'LinkedIn' | 'YouTube'; href: string; handle: string }>;

  /** Configurable curriculum frameworks (edit or remove to match client school) */
  curricula: CurriculumOption[];

  /** Configurable educational stages */
  educationalLevels: EducationalLevel[];

  /** Admissions quick settings */
  admissions: {
    intakeLabel: string;
    ctaHeadline: string;
    ctaSubtext: string;
    feeScheduleNote: string;
    applicationPortalUrl: string | null;
  };

  /** Backend integration configuration (not wired in static demo) */
  integrations: {
    formEndpoint: string | null;
    analyticsId: string | null;
    mapEmbedUrl: string | null;
  };

  /** Primary hero content */
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    image: string;
    imageAlt: string;
    primaryCta: { label: string; to: string };
    secondaryCta: { label: string; to: string };
  };
}

/**
 * CENTRALIZED SCHOOL CONFIGURATION
 * To adapt this template for a different school in Kenya, update this file
 * and the content modules under src/data/, then replace assets in public/images/.
 */
export const schoolConfig: SchoolConfig = {
  name: 'Northfield Academy',
  shortName: 'Northfield',
  monogram: 'NA',
  tagline: 'Where Potential Becomes Purpose.',
  foundedLabel: 'Demonstration School Brand · Kenya',
  demoNotice:
    'Northfield Academy is a fictional demonstration school created to showcase this reusable website template. All contact details, dates, testimonials, and sample content are placeholders.',
  logoImageUrl: null,

  colors: {
    primary: '#183B32',
    primaryDark: '#102922',
    surface: '#F7F6F0',
    surfaceAlt: '#EEECE3',
    sage: '#A7B5A0',
    accent: '#B69A62',
    accentText: '#7A6332',
    ink: '#292D2B',
    inkMuted: '#525A55',
    rule: '#DDDAD0',
  },

  contact: {
    addressLine1: '14 Ridgeway Garden Lane (Sample Address)',
    addressLine2: 'Karen, P.O. Box 00000 – 00502',
    city: 'Nairobi',
    country: 'Kenya',
    phoneDisplay: '+254 (0) 700 000 000',
    phoneHref: 'tel:+254700000000',
    admissionsEmail: 'admissions@northfield-example.ac.ke',
    generalEmail: 'office@northfield-example.ac.ke',
    whatsappNumber: '254700000000',
    officeHours: 'Mon – Fri · 7:30 am – 4:30 pm EAT (Sample)',
    mapCoordinatesLabel: 'Sample Location Pin · Replace with client Google Maps embed',
  },

  parentResources: [
    { label: 'Term Calendar', to: '/news?category=Events' },
    { label: 'School Notices', to: '/news' },
    { label: 'Contact Office', to: '/contact' },
  ],

  social: [
    { platform: 'Instagram', href: 'https://instagram.com', handle: '@northfield.demo' },
    { platform: 'Facebook', href: 'https://facebook.com', handle: 'Northfield Academy Demo' },
    { platform: 'LinkedIn', href: 'https://linkedin.com', handle: 'Northfield Academy' },
    { platform: 'YouTube', href: 'https://youtube.com', handle: 'Northfield Stories' },
  ],

  curricula: [
    {
      id: 'cbc-cbe',
      name: 'Kenyan CBC / CBE Framework',
      shortLabel: 'CBC / CBE',
      overview:
        'A configurable overview for schools following Kenya’s Competency-Based Curriculum and Competency-Based Education pathway, emphasising practical skills, values, citizenship, and learner agency.',
      pathways: [
        'Early Years Education (PP1 & PP2)',
        'Lower & Upper Primary (Grades 1–6)',
        'Junior School (Grades 7–9)',
        'Senior School Pathways (Grades 10–12: STEM, Social Sciences, Arts & Sports Science)',
      ],
      assessmentApproach:
        'Balanced school-based formative tasks, project portfolios, and national milestone assessments — adaptable to match the school’s exact KNEC alignment.',
    },
    {
      id: 'cambridge',
      name: 'British / Cambridge Pathway',
      shortLabel: 'Cambridge',
      overview:
        'An example slot for schools offering Cambridge International or British curriculum tracks, highlighting inquiry, subject depth, and international university progression.',
      pathways: [
        'Early Years Foundation Stage (EYFS)',
        'Cambridge Primary (Years 1–6)',
        'Lower Secondary (Years 7–9)',
        'IGCSE & A-Level (Years 10–13)',
      ],
      assessmentApproach:
        'Continuous classroom feedback paired with progression checkpoints and internationally recognised external examinations at IGCSE and A-Level.',
    },
    {
      id: 'blended',
      name: 'Custom / Dual-Track Option',
      shortLabel: 'Dual / Other',
      overview:
        'Some independent schools in Kenya run parallel streams or blended international programmes. This configuration slot shows how curriculum sections can be tailored effortlessly.',
      pathways: [
        'Edit these pathway items in src/config/schoolConfig.ts',
        'Enable only the frameworks your client school actually offers',
        'Add bilingual, IB, Montessori, or faith-based programme notes',
      ],
      assessmentApproach:
        'Replace this copy with the school’s approved assessment policy, reporting cadence, and parent-teacher conference rhythm.',
    },
  ],

  educationalLevels: [
    {
      id: 'early-years',
      label: 'Early Years',
      ageRange: 'Ages 3 – 5 (Sample)',
      grades: 'Pre-Primary · PP1 & PP2',
      summary:
        'A calm, tactile beginning where young children cultivate language, curiosity, early numeracy, and warm friendships through guided play and outdoor exploration.',
      image: '/images/early-years-room.jpg',
      imageAlt: 'Two young children thoughtfully building with wooden blocks in a sunlit early years classroom',
      curriculumNote: 'Configurable for PP1–PP2, Nursery/Reception, or Montessori',
      highlights: [
        'Warm, low-ratio classroom routines focused on belonging',
        'Phonics, storytelling, early numeracy, and sensory play',
        'Daily outdoor discovery, music, movement, and visual arts',
      ],
      link: '/academics#early-years',
    },
    {
      id: 'primary',
      label: 'Primary School',
      ageRange: 'Ages 6 – 11 (Sample)',
      grades: 'Grades 1 – 6',
      summary:
        'Strong foundations in literacy, mathematics, sciences, and Kiswahili & English communication, paired with creative inquiry and growing personal responsibility.',
      image: '/images/art-painting.jpg',
      imageAlt: 'Three primary school children painting watercolors together in a bright art studio',
      curriculumNote: 'Configurable for CBC Grades 1–6 or Primary Years 1–6',
      highlights: [
        'Structured reading culture and hands-on mathematical reasoning',
        'Environmental studies, integrated science, and digital literacy',
        'Art, music, swimming, team games, and pastoral mentorship',
      ],
      link: '/academics#primary',
    },
    {
      id: 'secondary',
      label: 'Junior & Senior Secondary',
      ageRange: 'Ages 12 – 18 (Sample)',
      grades: 'Grades 7 – 12 / Years 7 – 13',
      summary:
        'Rigorous, reflective scholarship across sciences, humanities, languages, and technology — preparing principled young adults for higher education and purposeful lives.',
      image: '/images/science-microscope.jpg',
      imageAlt: 'Secondary students examining specimens with optical microscopes in a modern science laboratory',
      curriculumNote: 'Configurable for Junior/Senior School, IGCSE, or A-Level',
      highlights: [
        'Dedicated laboratory sciences, mathematics, and computing',
        'Seminar-style writing, research projects, and debate',
        'University & career guidance tailored to each learner’s pathway',
      ],
      link: '/academics#secondary',
    },
  ],

  admissions: {
    intakeLabel: 'Enquiries Open · Sample Intake Cycle',
    ctaHeadline: "Your Child's Next Chapter Starts Here.",
    ctaSubtext:
      'We welcome prospective families to walk the grounds, meet our educators, and experience the calm, purposeful spirit of our classrooms firsthand.',
    feeScheduleNote:
      'Tuition and boarding/transport schedules are intentionally omitted in this template. Add your client school’s approved PDF fee guide or request-only policy here.',
    applicationPortalUrl: null,
  },

  integrations: {
    formEndpoint: null,
    analyticsId: null,
    mapEmbedUrl: null,
  },

  hero: {
    eyebrow: 'Independent Day School · Nairobi, Kenya (Demo)',
    headline: 'Where Potential Becomes Purpose.',
    subtext:
      'An inspiring learning community where curiosity is encouraged, character is developed and every learner is supported to achieve their best.',
    image: '/images/hero-campus-new.jpg',
    imageAlt: 'Northfield Academy campus building framed by mature green trees and sunlit lawns',
    primaryCta: { label: 'Discover Our School', to: '/about' },
    secondaryCta: { label: 'Explore Admissions', to: '/admissions' },
  },
};

export function applySchoolTheme(config: SchoolConfig = schoolConfig) {
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', config.colors.primary);
  root.style.setProperty('--brand-primary-dark', config.colors.primaryDark);
  root.style.setProperty('--brand-surface', config.colors.surface);
  root.style.setProperty('--brand-surface-alt', config.colors.surfaceAlt);
  root.style.setProperty('--brand-sage', config.colors.sage);
  root.style.setProperty('--brand-accent', config.colors.accent);
  root.style.setProperty('--brand-accent-text', config.colors.accentText);
  root.style.setProperty('--brand-ink', config.colors.ink);
  root.style.setProperty('--brand-ink-muted', config.colors.inkMuted);
  root.style.setProperty('--brand-rule', config.colors.rule);
}
