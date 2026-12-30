export interface AcademicPillarDetail {
  title: string;
  description: string;
  points: string[];
}

export const learningApproachItems: AcademicPillarDetail[] = [
  {
    title: 'Active Inquiry & Clarity',
    description:
      'Lessons balance explicit instruction with guided exploration so learners build secure foundations before tackling open-ended problems.',
    points: [
      'Structured daily reading and expressive writing across subjects',
      'Clear learning intentions shared with both students and parents',
      'Regular formative feedback replacing last-minute exam pressure',
    ],
  },
  {
    title: 'STEM & Digital Readiness',
    description:
      'Mathematics, sciences, and computing are taught practically, equipping students to evaluate evidence, build prototypes, and use technology responsibly.',
    points: [
      'Age-appropriate coding, research skills, and digital citizenship',
      'Practical laboratory investigations integrated throughout term',
      'Emphasis on real-world Kenyan and global environmental challenges',
    ],
  },
  {
    title: 'Academic Support & Extension',
    description:
      'Every learner progresses at a distinct pace. Dedicated mentorship ensures those needing reinforcement receive quiet help while curious minds stay stretched.',
    points: [
      'Individualised learning check-ins with form tutors each term',
      'Targeted literacy and numeracy catch-up groups where needed',
      'Reading challenges, research essays, and academic competitions for extension',
    ],
  },
];

export const coCurricularLinks = [
  {
    title: 'Debate & Model Assembly',
    note: 'Critical thinking, research, and calm public speaking.',
  },
  {
    title: 'Science & Eco Club',
    note: 'Practical experiments, tree planting, and sustainability projects.',
  },
  {
    title: 'Choir, Strings & Drama',
    note: 'Ensemble listening, stage confidence, and seasonal recitals.',
  },
  {
    title: 'Coding & Robotics Lab',
    note: 'Collaborative problem-solving and introductory engineering.',
  },
  {
    title: 'Reading & Writers Circle',
    note: 'Student book reviews, creative essays, and school magazine editing.',
  },
  {
    title: 'School Sports Squads',
    note: 'Football, athletics, swimming, netball, and inter-school friendly fixtures.',
  },
];
