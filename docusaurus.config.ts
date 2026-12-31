import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Seek-Key 小恐龙知识中心',
  tagline: 'Human 茶叙 · Agent DDI (A-OCI) 双轨知识入口',
  favicon: 'img/favicon.ico',

  url: 'https://about-asn.git4ta.fun',
  baseUrl: '/',

  organizationName: 'Seek-Key-LTD',
  projectName: 'docusaurus-docs',

  markdown: {
    format: 'detect',
  },

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {
        label: '简体中文',
        direction: 'ltr',
        htmlLang: 'zh-CN',
      },
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Seek-Key 小恐龙',
      logo: {
        alt: 'Seek-Key Docusaurus Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/human',
          label: 'Human · 茶叙',
          position: 'left',
        },
        {
          to: '/ddi',
          label: 'Agent · DDI (A-OCI)',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: '全部文档',
        },
        {
          href: 'https://asn.git4ta.fun/',
          label: '🏛️ 主站工作台',
          position: 'left',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/Seek-Key-LTD/docusaurus-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} Seek-Key-LTD · Human (/human) & Agent DDI (/ddi · /llms.txt · /aoci-index.txt).`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
