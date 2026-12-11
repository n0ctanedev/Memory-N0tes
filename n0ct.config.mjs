// @ts-check

/** @param {string} subject @param {string} slug @param {string} title @param {'derivations'|'diagrams-and-processes'} [middlePage] @param {boolean} [chapterFormulaSheet] */
const chapter = (subject, slug, title, middlePage = 'derivations', chapterFormulaSheet = false) => {
  const middle = middlePage === 'diagrams-and-processes'
    ? { slug: 'topics/' + subject + '/' + slug + '/diagrams-and-processes', label: 'Diagrams & Processes' }
    : { slug: 'topics/' + subject + '/' + slug + '/derivations', label: 'Derivations' };
  const exams = [
    { slug: 'topics/' + subject + '/' + slug + '/boards-questions', label: 'Boards Questions' },
    { slug: 'topics/' + subject + '/' + slug + '/jee-mains', label: 'JEE Main' },
    { slug: 'topics/' + subject + '/' + slug + '/jee-advanced', label: 'JEE Advanced' },
  ];
  if (subject === 'phys' || subject === 'chem') exams.push({ slug: 'topics/' + subject + '/' + slug + '/neet', label: 'NEET' });
  return {
    label: title, collapsed: true,
    items: [
      { slug: 'topics/' + subject + '/' + slug, label: 'Overview' },
      { slug: 'topics/' + subject + '/' + slug + '/general-mcq', label: 'General MCQ' },
      ...(chapterFormulaSheet ? [{ slug: 'topics/' + subject + '/' + slug + '/formula-sheet', label: 'Formula Sheet' }] : []),
      middle, ...exams,
    ],
  };
};

/** @param {string} label @param {string} id @param {string} icon @param {string} slug @param {Array<[string, string]>} chapters @param {boolean} [formulaSheet] */
const subjectTopic = (label, id, icon, slug, chapters, formulaSheet = true) => ({
  label, id, icon, link: '/topics/' + slug + '/',
  items: [
    { slug: 'topics/' + slug, label: 'Overview' },
    ...(formulaSheet ? [{ slug: 'topics/' + slug + '/formula-sheet', label: 'Formula Sheet' }] : []),
    ...chapters.map(([chapterSlug, title]) => chapter(
      slug,
      chapterSlug,
      title,
      'derivations',
      slug === 'maths' && ['applications-of-derivatives', 'integrals'].includes(chapterSlug),
    )),
  ],
});

/** @type {Array<[string, string]>} */
const maths = [["relations-and-functions","Relations and Functions"],["inverse-trigonometric-functions","Inverse Trigonometric Functions"],["matrices","Matrices"],["determinants","Determinants"],["continuity-and-differentiability","Continuity and Differentiability"],["applications-of-derivatives","Applications of Derivatives"],["integrals","Integrals"],["applications-of-integrals","Applications of Integrals"],["differential-equations","Differential Equations"],["vector-algebra","Vector Algebra"],["three-dimensional-geometry","Three Dimensional Geometry"],["linear-programming","Linear Programming"],["probability","Probability"]];
/** @type {Array<[string, string]>} */
const physics = [["electric-charges-and-fields","Electric Charges and Fields"],["electrostatic-potential-and-capacitance","Electrostatic Potential and Capacitance"],["current-electricity","Current Electricity"],["moving-charges-and-magnetism","Moving Charges and Magnetism"],["magnetism-and-matter","Magnetism and Matter"],["electromagnetic-induction","Electromagnetic Induction"],["alternating-current","Alternating Current"],["electromagnetic-waves","Electromagnetic Waves"],["ray-optics-and-optical-instruments","Ray Optics and Optical Instruments"],["wave-optics","Wave Optics"],["dual-nature-of-radiation-and-matter","Dual Nature of Radiation and Matter"],["atoms","Atoms"],["nuclei","Nuclei"],["semiconductor-electronics","Semiconductor Electronics: Materials, Devices and Simple Circuits"]];
/** @type {Array<[string, string]>} */
const chemistry = [["solutions","Solutions"],["electrochemistry","Electrochemistry"],["chemical-kinetics","Chemical Kinetics"],["d-and-f-block-elements","The d- and f-Block Elements"],["coordination-compounds","Coordination Compounds"],["haloalkanes-and-haloarenes","Haloalkanes and Haloarenes"],["alcohols-phenols-and-ethers","Alcohols, Phenols and Ethers"],["aldehydes-ketones-and-carboxylic-acids","Aldehydes, Ketones and Carboxylic Acids"],["amines","Amines"],["biomolecules","Biomolecules"]];
/** @type {Array<[string, string]>} */
const biology = [];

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
      subjectTopic('Biology', 'biology', 'lucide:leaf', 'biology', biology, false),
    ],
  },

  versioning: false,

  integrations: {
    basePath: {},
    announcement: false,
    kbd: {},
    llmsTxt: {},
    scrollToTop: { smoothScroll: true },
    llmActions: {},
    sidebarSwipe: {},
    linksValidator: {},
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
      appleTouchIcon: 'favicon.svg',
      notifications: {
        blog: { enabled: true, sender: 'Memory N0tes' },
        announcements: false,
      
        push: { endpoint: "https://memory-n0tes-push.n0ctanedev.workers.dev" }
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
