import { defineConfig } from "vitepress";
import type { HeadConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

const brandLogo = { light: '/ak-light.svg', dark: '/ak-dark.svg', alt: 'AK' };

const SITE_URL = 'https://blog.abhinkrishna.com';
const BASE_PATH = '/';

export default withMermaid(
  defineConfig({
    // Serve from the root of the custom domain
    base: BASE_PATH,
    
    title: "Abhin Krishna",
    description: "Exploring Brain-Computer Interfaces, LLMs, and building the future.",
    cleanUrls: true,

    // Auto-generates sitemap.xml at build time
    sitemap: {
      hostname: SITE_URL
    },
    
    head: [
      // Google Analytics
      ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-EE4E441Y4N' }],
      [
        'script',
        {},
        `window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-EE4E441Y4N');`
      ],

      // Portfolio branding
      ['link', { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=ak2' }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png?v=ak2' }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png?v=ak2' }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48.png?v=ak2' }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96.png?v=ak2' }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192.png?v=ak2' }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/favicon-512.png?v=ak2' }],
      ['link', { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/favicon.svg?v=ak2' }],
      ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=ak2' }],

      // OpenGraph global tags
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: 'Abhin Krishna' }],
      ['meta', { property: 'og:locale', content: 'en_US' }],
      ['meta', { property: 'og:image', content: `${SITE_URL}/og-image.png?v=ak2` }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],

      ['meta', { property: 'og:image:type', content: 'image/png' }],
      ['meta', { property: 'og:image:alt', content: 'Abhin Krishna — Engineering, AI & Neurotech. AK logo and blue binary brain.' }],

      // Twitter Card global tags
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:site', content: '@dearabhin' }],
      ['meta', { name: 'twitter:creator', content: '@dearabhin' }],
      ['meta', { name: 'twitter:image:alt', content: 'Abhin Krishna — Engineering, AI & Neurotech. AK logo and blue binary brain.' }],
      ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-image.png?v=ak2` }],
    ],

    // Dynamic per-page meta tags (og:title, og:description, og:url, canonical)
    // transformHead runs during SSR so tags appear in the actual HTML source
    transformHead({ pageData }) {
      const canonicalUrl = `${SITE_URL}${BASE_PATH}${pageData.relativePath}`
        .replace(/index\.md$/, '')
        .replace(/\.md$/, '');

      const head: HeadConfig[] = [
        ['link', { rel: 'canonical', href: canonicalUrl }],
        ['meta', { property: 'og:title', content: pageData.title || 'Abhin Krishna — Engineering, AI & Neurotech' }],
        ['meta', { property: 'og:url', content: canonicalUrl }],
      ];

      if (pageData.description) {
        head.push(['meta', { property: 'og:description', content: pageData.description }]);
      }

      // Mark posts as article type for richer search results
      if (pageData.relativePath.startsWith('posts/')) {
        head.push(['meta', { property: 'og:type', content: 'article' }]);
        if (pageData.frontmatter?.date) {
          head.push(['meta', { property: 'article:published_time', content: String(pageData.frontmatter.date) }]);
        }
      }

      return head;
    },

    themeConfig: {
      logo: brandLogo,
      
      // Enables the sleek local search bar at the top
      search: {
        provider: "local"
      },
      
      // Top Navigation
      nav: [
        { text: "Home", link: "/" },
        { text: "Posts", link: "/posts/ai-and-llms" }
      ],
      
      // Left Sidebar Navigation
      sidebar: [
        {
          text: "Recent Articles",
          items: [
            { text: "AI & Machine Learning", link: "/posts/ai-and-llms" },
            { text: "Computational Neuroscience", link: "/posts/neurotech" },
            { text: "Startups & Hardware", link: "/posts/startup-journey" }
          ]
        }
      ],
      
      // Social Links connected to your accounts
      socialLinks: [
        { icon: "github", link: "https://github.com/dearabhin" },
        { icon: "twitter", link: "https://x.com/dearabhin" },
        { icon: "linkedin", link: "https://www.linkedin.com/in/abhin-krishna/" },
        { icon: "youtube", link: "https://youtube.com/dearabhin" },
        { icon: "instagram", link: "https://instagram.com/dearabhin" }
      ],
      
      footer: {
        message: 'Built with Sting Energy Drink <img src="/sting-energy.png" alt="Sting" style="height: 1.2em; display: inline-block; vertical-align: middle; margin-left: 4px; margin-bottom: 3px;" />',
        copyright: 'Copyright © 2026 Abhin Krishna'
      }
    },

    // Gives your code blocks the polished GitHub syntax highlighting
    markdown: {
      theme: {
        light: 'github-light',
        dark: 'github-dark'
      }
    },

    // Custom Mermaid configuration using the portfolio palette
    mermaid: {
      theme: 'base',
      themeVariables: {
        primaryColor: '#e8f2ff',
        primaryBorderColor: '#528cce',
        primaryTextColor: '#081424',
        lineColor: '#5785b8',
        fontFamily: 'Inter, sans-serif',
        fontSize: '18px'
      },
      flowchart: {
        nodeSpacing: 40,
        rankSpacing: 56,
        padding: 12
      }
    }
  })
);