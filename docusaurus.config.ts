import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Seek-Key 知识中心',
  tagline: '多语言知识库与智能体聚合路由',
  favicon: 'img/favicon.ico',

  // 部署配置 (Cloudflare Pages)
  url: 'https://about-asn.git4ta.fun',
  baseUrl: '/',

  organizationName: 'Seek-Key-LTD',
  projectName: 'docusaurus-docs',

  markdown: {
    format: 'detect',
  },

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // 多语言配置 (主理人与知识库多语种分发)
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
      title: 'Seek-Key 知识中心',
      logo: {
        alt: 'Docusaurus Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: '文档',
        },
        {
          to: '/agent-routes',
          label: '智能体聚合路由 (Agents)',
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
      copyright: `Copyright © ${new Date().getFullYear()} Seek-Key-LTD. 基于 Docusaurus 与 Cloudflare 构建.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
