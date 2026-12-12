// @ts-check

import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const docsRoot = resolve(process.cwd(), 'src/content/docs/topics');
/** @param {string} subject @param {string} relativePath */
const hasDoc = (subject, relativePath) => ['.md', '.mdx'].some((ext) =>
  existsSync(resolve(docsRoot, subject, relativePath + ext)),
);

/**
 * @typedef {{ slug: string, label: string } | { label: string, collapsed: true, items: SidebarItem[] }} SidebarItem
 * @typedef {{ label: string, id: string, icon: string, link: string, items: SidebarItem[] }} SidebarTopic
 */

/**
 * @param {string} subject
 * @param {string} slug
 * @param {string} title
 * @param {'derivations'|'diagrams-and-processes'} [middlePage]
 * @returns {SidebarItem}
 */
const chapter = (subject, slug, title, middlePage = subject === 'biology' ? 'diagrams-and-processes' : 'derivations') => {
  /** @type {SidebarItem[]} */
  const items = [];
  /** @param {string} page @param {string} label */
  const add = (page, label) => {
    const relativePath = page ? slug + '/' + page : slug + '/index';
    if (hasDoc(subject, relativePath)) {
      items.push({
        slug: 'topics/' + subject + '/' + slug + (page ? '/' + page : ''),
        label,
      });
    }
  };

  add('', 'Overview');
  add('general-mcq', 'General MCQ');
  add('formula-sheet', 'Formula Sheet');
  add('rule-sheet', 'Rule Sheet');
  add(middlePage, middlePage === 'diagrams-and-processes' ? 'Diagrams & Processes' : 'Derivations');
  add('boards-questions', 'Boards Questions');

  if (subject !== 'biology') {
    add('jee-mains', 'JEE Main');
    add('jee-advanced', 'JEE Advanced');
  }
  if (subject !== 'maths') add('neet', 'NEET');
  add('resources', 'Resources');

  return { label: title, collapsed: true, items };
};

/**
 * @param {string} label
 * @param {string} id
 * @param {string} icon
 * @param {string} slug
 * @param {Array<[string, string]>} chapters
 * @param {boolean} [formulaSheet]
 * @returns {SidebarTopic | null}
 */
const subjectTopic = (label, id, icon, slug, chapters, formulaSheet = true) => {
  /** @type {SidebarItem[]} */
  const items = [];
  if (hasDoc(slug, 'index')) items.push({ slug: 'topics/' + slug, label: 'Overview' });
  if (formulaSheet && hasDoc(slug, 'formula-sheet')) {
    items.push({ slug: 'topics/' + slug + '/formula-sheet', label: 'Formula Sheet' });
  }

  const registeredChapters = chapters
    .filter(([chapterSlug]) => hasDoc(slug, chapterSlug + '/index'))
    .map(([chapterSlug, title]) => chapter(
      slug,
      chapterSlug,
      title,
      slug === 'biology' ? 'diagrams-and-processes' : 'derivations',
    ));
  items.push(...registeredChapters);
  if (registeredChapters.length === 0) return null;

  return { label, id, icon, link: '/topics/' + slug + '/', items };
};

/** @type {Array<[string, string]>} */
const maths = [["applications-of-derivatives","Applications of Derivatives"],["integrals","Integrals"],["vector-algebra","Vector Algebra"],["probability","Probability"]];
/** @type {Array<[string, string]>} */
const physics = [["electric-charges-and-fields","Electric Charges and Fields"],["electrostatic-potential-and-capacitance","Electrostatic Potential and Capacitance"]];
/** @type {Array<[string, string]>} */
const chemistry = [["solutions","Solutions"],["chemical-kinetics","Chemical Kinetics"]];

/** @satisfies {import('@n0ctanedev/starlight-n0ct').N0ctConfig} */
const config = {
  title: 'Memory N0tes',
  description: 'Compact Class XII notes: Odisha Elements Mathematics and NCERT Physics, Chemistry and Biology.',
  favicon: '/favicon.svg',

  sidebar: {
    topicDisplay: 'dropdown',
    topics: [
      subjectTopic('Maths', 'maths', 'lucide:sigma', 'maths', maths),
      subjectTopic('Physics', 'phys', 'lucide:atom', 'phys', physics),
      subjectTopic('Chemistry', 'chem', 'lucide:flask-conical', 'chem', chemistry),
    ].filter((topic) => topic !== null),
  },

  versioning: false,

  // Search ranking is deliberately tag-first. Content is Pagefind's baseline
  // weight (1), followed by description, title, then page tags.
  search: {
    maxResults: 12,
    proximity: {},
    ranking: {
      metaWeights: { tags: 12, title: 8, description: 4 },
    },
  },

  integrations: {
    basePath: {},
    announcement: {
      enabled: true,
      displayMode: 'rotate',
      rotateInterval: 5000,
      showRotateIndicator: true,
      announcements: [
        {
          id: 'chapter-chem-solutions-2026-12-12',
          content: 'Chemistry - Solutions has been refactored with CHSE notes, worked board practice and complete entrance question banks. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/chem/solutions/',
          },
          endDate: '2027-02-12',
        },
        {
          id: 'chapter-chem-chemical-kinetics-2026-12-12',
          content: 'Chemistry - Chemical Kinetics is now available with CHSE notes, worked practice and separate JEE/NEET banks. Check it out.',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/chem/chemical-kinetics/',
          },
          endDate: '2027-02-12',
        },
        {
          id: 'chapter-maths-aod-2026-12-12',
          content: 'Maths - A.O.D. have been added... Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/applications-of-derivatives/',
          },
          endDate: '2027-01-11',
        },
        {
          id: 'chapter-maths-integrals-2026-12-12',
          content: 'Maths - Integrals have been refactored... Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/integrals/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-maths-vector-algebra-2026-12-12',
          content: 'Maths - Vector Algebra now has rapid revision notes and verified short/extended recaps. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/vector-algebra/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-maths-probability-2026-12-12',
          content: 'Maths - Probability has been rebuilt with CHSE-core notes and complete practice banks. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/maths/probability/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-physics-electrostatic-potential-capacitance-2026-12-12',
          content: 'Physics - Electrostatic Potential and Capacitance has been rebuilt with CHSE-scope notes and complete entrance practice. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/phys/electrostatic-potential-and-capacitance/',
          },
          endDate: '2027-02-01',
        },
        {
          id: 'chapter-physics-electric-charges-fields-2026-12-12',
          content: 'Physics - Electric Charges and Fields has been rebuilt with CHSE-scope notes and complete entrance practice. Check it out..',
          variant: 'tip',
          dismissible: true,
          link: {
            text: 'Open chapter',
            href: '/topics/phys/electric-charges-and-fields/',
          },
          endDate: '2027-02-01',
        },
      ],
    },
    kbd: {},
    llmsTxt: {},
    scrollToTop: { smoothScroll: true },
    llmActions: {},
    sidebarSwipe: {},
    linksValidator: {},
    tags: { show: false },
    blog: {
      prefix: 'blog',
      navigation: 'header-start',
      metrics: { readingTime: true, words: 'rounded' },
      authors: {
        n0ctanedev: {
          name: 'N0ctane._.Dev',
          title: 'The Dev Guy',
          picture: 'https://github.com/n0ctanedev.png',
          url: 'https://github.com/n0ctanedev',
        },
      },
    },
    // Enable Starlight-N0ct's built-in Starlight Image Zoom integration.
    imageZoom: {},
    codeblocks: {},
    katex: { strict: 'warn' },
    mermaid: { theme: 'default' },
    quiz: {
      manifest: true,
      validate: true,
      quizDefaults: {
        autoNumber: true,
        shuffle: true,
        confetti: false,
      },
    },
    pwa: {
      appleTouchIcon: 'pwa-192.png',
      notifications: {
        blog: { enabled: true, sender: 'Blog Updates' },
        announcements: { enabled: true, sender: 'Chapter Updates' },
        push: { endpoint: 'https://memory-n0tes-push.n0ctanedev.workers.dev' },
      },
    },
  },

  icons: { iconDir: './src/icons', include: { lucide: ['*'] } },

  footer: {
    text: 'Odisha Elements Maths • NCERT Physics · Chemistry · Biology',
    links: [
      { label: 'NCERT Textbooks', link: 'https://ncert.nic.in/textbook.php', newTab: true },
      { label: 'GitHub', link: 'https://github.com/n0ctanedev/memory-n0tes', newTab: true },
    ],
    icons: [{ icon: 'lucide:github', link: 'https://github.com/n0ctanedev/memory-n0tes', label: 'GitHub', newTab: true }],
  },

  theme: {
    defaultTheme: 'n0ctane',
    glow: 'subtle',
    contentWidth: '68rem',
    sidebarWidth: '18rem',
    themes: {
      n0ctane: {
        label: 'N0ctane',
        colors: {
          dark: {
            brandGradient: 'linear-gradient(115deg, #F25CFF 0%, #8C42FF 52%, #00E5FF 100%)',
            palette: { primary:'#F25CFF', secondary:'#8C42FF', accent:'#00E5FF', surface:'#131626', text:'#E6EAF8', background:'#0B0D17', highlight:'#2A85FF', highlightText:'#080A15' },
            codePalette: { background:'#0D1020', foreground:'#E6EAF8', comment:'#A3AED1', keyword:'#FF8DD6', string:'#9FE6B8', number:'#FFD18A', function:'#79DDF8', type:'#BDAAFF' },
          },
          light: {
            brandGradient: 'linear-gradient(115deg, #B72DBF 0%, #7540CE 52%, #00AFC2 100%)',
            palette: { primary:'#B72DBF', secondary:'#7540CE', accent:'#00AFC2', surface:'#FFFFFF', text:'#211D32', background:'#F6F5FB', highlight:'#286DCE', highlightText:'#FFFFFF' },
          },
        },
      },
      github: {
        label: 'GitHub',
        colors: {
          dark: { brandGradient:'linear-gradient(115deg, #4493F8 0%, #8957E5 52%, #3FB950 100%)', palette:{ primary:'#4493F8',secondary:'#8957E5',accent:'#3FB950',surface:'#161B22',text:'#E6EDF3',background:'#0D1117',highlight:'#1F6FEB',highlightText:'#FFFFFF' } },
          light: { palette:{ primary:'#0969DA',secondary:'#8250DF',accent:'#1A7F37',surface:'#FFFFFF',text:'#1F2328',background:'#F6F8FA' } },
        },
      },
      dracula: {
        label: 'Dracula',
        colors: {
          dark: { brandGradient:'linear-gradient(115deg, #BD93F9 0%, #FF79C6 52%, #8BE9FD 100%)', palette:{ primary:'#BD93F9',secondary:'#FF79C6',accent:'#8BE9FD',surface:'#343746',text:'#F8F8F2',background:'#282A36',highlight:'#44475A',highlightText:'#F8F8F2' } },
          light: { palette:{ primary:'#644AC9',secondary:'#A3144D',accent:'#036A96',surface:'#ECE9DF',text:'#1F1F1F',background:'#FFFBEB' } },
        },
      },
      catppuccin: {
        label: 'Catppuccin',
        colors: {
          dark: { brandGradient:'linear-gradient(115deg, #CBA6F7 0%, #F5C2E7 52%, #89DCEB 100%)', palette:{ primary:'#CBA6F7',secondary:'#F5C2E7',accent:'#89DCEB',surface:'#313244',text:'#CDD6F4',background:'#1E1E2E',highlight:'#89B4FA',highlightText:'#1E1E2E' } },
          light: { palette:{ primary:'#8839EF',secondary:'#EA76CB',accent:'#179299',surface:'#E6E9EF',text:'#4C4F69',background:'#EFF1F5' } },
        },
      },
    },
  },

  starlight: {
    lastUpdated: true,
    editLink: { baseUrl: 'https://github.com/n0ctanedev/memory-n0tes/edit/main/src/content/docs/' },
    customCss: ['./src/styles/custom.css'],
  },
};

export default config;
