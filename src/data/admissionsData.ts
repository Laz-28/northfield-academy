import type { AccordionItemData } from '../components/ui/Accordion';

export interface AdmissionStep {
  step: string;
  title: string;
  description: string;
}

export const admissionsSteps: AdmissionStep[] = [
  {
    step: '01',
    title: 'Discover the School',
    description:
      'Explore our educational stages, curriculum options, and school values online to see whether our community aligns with your family’s hopes.',
  },
  {
    step: '02',
    title: 'Enquire',
    description:
      'Send a brief enquiry noting your child’s age, prospective entry year, and any questions. Our admissions desk responds with relevant guidance.',
  },
  {
    step: '03',
    title: 'Arrange a Visit',
    description:
      'Walk the campus during a regular school morning, step inside learning spaces, and meet educators for an unhurried conversation.',
  },
  {
    step: '04',
    title: 'Submit an Application',
    description:
      'Complete the official school application packet and attach required student documents (configured to match your client school’s process).',
  },
  {
    step: '05',
    title: 'Receive Admission Guidance',
    description:
      'Following a gentle readiness interaction or placement conversation, families receive a clear decision letter and onboarding calendar.',
  },
];

export const admissionRequirements = [
  {
    heading: 'Standard Documents (Editable Checklist)',
    items: [
      'Completed application form (printed or via client portal)',
      'Copy of the child’s birth certificate or passport bio-data page',
      'Most recent school report / academic transcript (for Primary & Secondary)',
      'Transfer / clearance note from previous school (where applicable)',
      'Recent passport-size photographs and copy of parent/guardian ID',
      'Relevant immunisation or medical note required by the school',
    ],
  },
  {
    heading: 'Placement & Readiness Approach',
    items: [
      'Early Years: Relaxed play-based morning visit alongside parents',
      'Primary School: Friendly literacy & numeracy conversation matched to grade',
      'Junior & Senior Secondary: Placement review and student interview',
      'Replace these notes with your client school’s official admissions policy',
    ],
  },
];

export const admissionsFaqs: AccordionItemData[] = [
  {
    id: 'faq-curriculum',
    question: 'Which curriculum does this school template support?',
    answer:
      'This template is built to adapt cleanly to Kenyan CBC/CBE schools, Cambridge/British international schools, IB, or dual-track institutions. Edit the `curricula` array in src/config/schoolConfig.ts to show only the pathways your school offers.',
  },
  {
    id: 'faq-visit',
    question: 'Can we tour the school before applying?',
    answer:
      'Yes. We encourage families to visit during a normal school morning whenever possible so you can observe real classroom energy, speak with staff, and ask candid questions before submitting an application.',
  },
  {
    id: 'faq-fees',
    question: 'Where can parents find school fees and transport details?',
    answer:
      'In this demonstration template, no fictional tuition figures are shown. Real schools can either link an approved PDF fee schedule on this page or keep fees available directly upon enquiry through the Admissions Office.',
  },
  {
    id: 'faq-midyear',
    question: 'Are mid-year transfers accepted?',
    answer:
      'Mid-year admission typically depends on classroom capacity and alignment with the learner’s current curriculum stage. Families relocating within Kenya or internationally should reach out early to discuss availability.',
  },
  {
    id: 'faq-form',
    question: 'Does the enquiry form on this website store my information?',
    answer:
      'No. Because this is a static frontend template demonstration, no backend server or database is connected. The form validates your inputs locally and clearly notes how a developer connects a real submission endpoint before deployment.',
  },
];
