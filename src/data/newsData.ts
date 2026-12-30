export type NewsCategory = 'All' | 'Announcements' | 'Events' | 'Academics' | 'Community';

export interface NewsArticle {
  slug: string;
  title: string;
  category: Exclude<NewsCategory, 'All'>;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  body: string[];
  featured?: boolean;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'Announcements',
  'Events',
  'Academics',
  'Community',
];

export const newsArticles: NewsArticle[] = [
  {
    slug: 'term-one-open-morning-families',
    title: 'Sample Announcement: Upcoming Open Morning for Prospective Families',
    category: 'Events',
    date: 'Sample Date · Term 1',
    readTime: '3 min read',
    excerpt:
      'A guided morning walk through Early Years, Primary, and Secondary classrooms followed by informal conversation with educators and admissions staff.',
    image: '/images/classroom-desks.jpg',
    imageAlt: 'Sunlit classroom interior with neatly arranged wooden desks and chalkboard',
    author: 'Admissions Office (Placeholder)',
    featured: true,
    body: [
      'This sample news entry demonstrates how schools can announce upcoming open mornings, campus tours, and term dates cleanly inside the News & Events section.',
      'Prospective families typically begin with a brief welcome over tea in the library garden before visiting classrooms across their child’s prospective stage. Teachers remain focused on normal morning lessons so visitors can experience an authentic day.',
      'To replace this article for a live school deployment, edit src/data/newsData.ts or connect the template to a headless CMS such as Sanity, Contentful, or Strapi.',
    ],
  },
  {
    slug: 'student-science-inquiry-week',
    title: 'Inside Science Inquiry Week: Practical Lab Investigations',
    category: 'Academics',
    date: 'Sample Date · Term 2',
    readTime: '4 min read',
    excerpt:
      'Junior and senior secondary learners shared practical microscopy, water-quality observations, and environmental project notebooks with peers and parents.',
    image: '/images/library-study.jpg',
    imageAlt: 'Focused secondary student studying research notes at a library desk',
    author: 'Science Department (Placeholder)',
    body: [
      'During Inquiry Week, classrooms step back from routine notes to focus on testable questions drawn from everyday life in Kenya — from local soil composition to solar drying and clean water filtration.',
      'Working in pairs, students documented their methods, unexpected readings, and conclusions in plain laboratory notebooks before discussing findings with visiting parents during Friday afternoon showcase.',
      'All content shown here is fictional demonstration copy designed to illustrate a balanced editorial article layout.',
    ],
  },
  {
    slug: 'community-tree-planting-stewardship',
    title: 'Eco-Garden Stewardship & Indigenous Tree Planting Morning',
    category: 'Community',
    date: 'Sample Date · Term 2',
    readTime: '3 min read',
    excerpt:
      'Learners, parents, and grounds staff gathered beside the upper field to tend raised garden beds and plant young indigenous seedlings.',
    image: '/images/garden-planting.jpg',
    imageAlt: 'Young learners tending seedlings inside raised wooden garden beds',
    author: 'Eco Club Coordinators (Placeholder)',
    body: [
      'Environmental stewardship begins with small, repeatable habits. Throughout the term, each grade adopts a section of the school garden — watering herbs, observing pollinators, and recording seasonal rainfall.',
      'This demonstration post illustrates how community outreach stories give prospective parents an immediate sense of school values beyond academic results.',
    ],
  },
  {
    slug: 'inter-school-friendly-fixtures-recap',
    title: 'Autumn Sports Morning: Celebrating Teamwork Across the Pitches',
    category: 'Events',
    date: 'Sample Date · Term 3',
    readTime: '2 min read',
    excerpt:
      'Students from neighbouring schools joined our lower grass pitches for a morning of friendly football matches, relay races, and shared hospitality.',
    image: '/images/soccer-tanzania.jpg',
    imageAlt: 'Students playing football on a bright grass field',
    author: 'Sports Department (Placeholder)',
    body: [
      'Rather than focusing solely on trophies, our demonstration fixture morning spotlights preparation, encouragement on the sideline, and genuine camaraderie between visiting teams.',
      'Replace this summary with real fixture calendars, team rosters, and approved match photography when customising the site.',
    ],
  },
  {
    slug: 'library-reading-list-term-update',
    title: 'New East African & World Literature Added to the Central Library',
    category: 'Announcements',
    date: 'Sample Date · Term 1',
    readTime: '2 min read',
    excerpt:
      'Our sample reading bulletin highlights new age-appropriate fiction, Kiswahili storybooks, and non-fiction reference titles curated for home reading.',
    image: '/images/library-tables.jpg',
    imageAlt: 'Quiet sunlit library with timber reading tables and bookshelves',
    author: 'Library Team (Placeholder)',
    body: [
      'A calm reading habit supports confidence in every other subject. Schools using this template can publish termly book lists, library hours, and parent reading tips directly under Announcements.',
      'Because articles support clean, scannable typography and high-contrast layouts, existing parents can read notices comfortably even on modest Android screens.',
    ],
  },
];
