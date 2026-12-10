// @ts-check
/**
 * Subjects are the sidebar topics. Selecting one changes the sidebar to its chapter list.
 * @satisfies {import('@n0ctanedev/starlight-n0ct').N0ctConfig}
 */
const config = {
  title: 'Memory N0tes',
  description: 'Compact, NCERT-based Class XII revision notes for Physics, Chemistry and Mathematics.',
  favicon: '/favicon.svg',

  sidebar: {
    topicDisplay: 'dropdown',
    topics: [
      { label: 'Physics', id: 'physics', icon: 'lucide:atom', link: '/physics/', directory: 'physics' },
      { label: 'Chemistry', id: 'chemistry', icon: 'lucide:flask-conical', link: '/chemistry/', directory: 'chemistry' },
      { label: 'Mathematics', id: 'mathematics', icon: 'lucide:sigma', link: '/mathematics/', directory: 'mathematics' },
    ],
  },

  // Class XII is the only populated class. Never add a fake archive just to show a selector.
  // Enable Starlight Versions once another distinct class archive is available.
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
    blog: false,
    imageZoom: {},
  },

  icons: { iconDir: './src/icons', include: { lucide: ['*'] } },

  footer: {
    text: 'NCERT Class XII • Physics · Chemistry · Mathematics',
    links: [
      { label: 'NCERT Textbooks', link: 'https://ncert.nic.in/textbook.php', newTab: true },
      { label: 'GitHub', link: 'https://github.com/n0ctanedev/Memory-N0tes', newTab: true },
    ],
    icons: [{ icon: 'lucide:github', link: 'https://github.com/n0ctanedev/Memory-N0tes', label: 'GitHub', newTab: true }],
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
    editLink: { baseUrl: 'https://github.com/n0ctanedev/Memory-N0tes/edit/main/src/content/docs/' },
    customCss: ['./src/styles/custom.css'],
  },
};
export default config;
