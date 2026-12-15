/* =========================================================
   ZXH OFFICIAL — PROJECTS DATA
   =========================================================
   Categories: media | ai | dev | islamic | utility
   Featured: 4 big cards. Rest: mini grid.
   ========================================================= */

const ZXH_PROJECTS = [

  /* ==================== FEATURED PROJECTS ==================== */

  {
    id: 'media-downloader',
    name: 'ZXH All Media Downloader',
    category: 'media',
    description: 'Multi-platform media downloader supporting 50+ video platforms. Clean, fast & mobile-friendly interface with no watermark. Users worldwide use this daily.',
    link: 'https://zxh-all-media-downloader.pages.dev/',
    icon: 'https://i.ibb.co/F4NTCGb8/image-search-1778996470690.jpg',
    featured: true,
    tags: ['MEDIA ENGINE'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'Cloudflare', id: 'cloudflare' },
      { name: 'API', id: 'api' }
    ],
    gradient: 'from-zxh-cyan via-zxh-violet to-zxh-magenta',
    accent: 'magenta'
  },

  {
    id: 'official-tv',
    name: 'ZXH Official TV',
    category: 'media',
    description: 'Live TV streaming platform with smooth entertainment experience. Multiple channels, sports, and Islamic content in one clean interface.',
    link: 'https://zxh-officialhn-fast-tv.pages.dev/',
    icon: 'https://i.ibb.co/HpXBSnwK/file-0000000078688211b38503c1a2bb633e.png',
    featured: true,
    tags: ['STREAMING PLATFORM'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'HLS.js', id: 'hls' },
      { name: 'CSS3', id: 'css' }
    ],
    gradient: 'from-zxh-magenta via-zxh-gold to-zxh-cyan',
    accent: 'cyan'
  },

  {
    id: 'ai-image-gen',
    name: 'ZXH AI Image Generator',
    category: 'ai',
    description: 'Turn your ideas into stunning AI-generated visuals using simple text prompts. Modern interface with instant generation.',
    link: 'https://zxh-ai-img-generater.pages.dev/',
    icon: 'https://i.ibb.co/Pv59mWSz/image-search-1778546217604.png',
    featured: true,
    tags: ['AI TOOL'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'AI API', id: 'api' },
      { name: 'Tailwind', id: 'tailwind' }
    ],
    gradient: 'from-zxh-violet via-zxh-magenta to-zxh-gold',
    accent: 'magenta'
  },

  {
    id: 'toolkit-gen',
    name: 'ZXH Toolkit Generator',
    category: 'utility',
    description: 'All-in-one toolkit to generate, create & customize instantly. Templates, fonts, images, and text tools — everything in one place.',
    link: 'https://zxh-paid-hosting.gt.tc/?slug=toolkit-generator',
    icon: 'https://i.ibb.co/vxHxX0rk/zxh-official-toolkit-gen.jpg',
    featured: true,
    tags: ['ALL-IN-ONE SUITE'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'CSS3', id: 'css' },
      { name: 'PHP', id: 'php' }
    ],
    gradient: 'from-zxh-gold via-zxh-magenta to-zxh-violet',
    accent: 'gold'
  },

  /* ==================== MORE PROJECTS (MINI GRID) ==================== */

  {
    id: 'api-discover',
    name: 'ZXH API Discover',
    category: 'dev',
    description: 'Discover & inspect API endpoints easily.',
    link: 'https://zxh-api-fetcher-official.pages.dev/',
    icon: 'https://i.ibb.co/JRkZYZ67/file-00000000571082118761368d0209b814.png',
    featured: false,
    tags: ['DEV TOOL'],
    langs: [
      { name: 'JavaScript', id: 'javascript' },
      { name: 'REST', id: 'rest' }
    ],
    gradient: 'from-zxh-cyan to-zxh-violet',
    accent: 'cyan'
  },

  {
    id: 'html-encrypter',
    name: 'ZXH HTML Encrypter Pro',
    category: 'dev',
    description: 'Protect your HTML source code.',
    link: 'https://zxh-official-encrypter.pages.dev/',
    icon: 'https://i.ibb.co/wh4Bmx9p/image-search-1777730954276.png',
    featured: false,
    tags: ['SECURITY'],
    langs: [
      { name: 'JavaScript', id: 'javascript' },
      { name: 'HTML', id: 'html' }
    ],
    gradient: 'from-zxh-magenta to-zxh-violet',
    accent: 'magenta'
  },

  {
    id: 'music-player',
    name: 'ZXH Music Player',
    category: 'media',
    description: 'Clean & modern music player.',
    link: 'https://zxh-musicjj-player.pages.dev/',
    icon: 'https://i.ibb.co/dwVWzmHv/file-000000002dc88211a8ce759094ea6062.png',
    featured: false,
    tags: ['MEDIA'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'Audio API', id: 'audio' }
    ],
    gradient: 'from-zxh-cyan to-zxh-lime',
    accent: 'cyan'
  },

  {
    id: 'al-quran',
    name: 'Al Quran Ul Kareem',
    category: 'islamic',
    description: 'Read, listen & reflect on Quran.',
    link: 'https://zxh-holy-quran.vercel.app/',
    icon: 'https://i.postimg.cc/d3QBZsks/file_00000000708872079ccfb04f204166f1.png',
    featured: false,
    tags: ['ISLAMIC'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'CSS3', id: 'css' }
    ],
    gradient: 'from-emerald-500 to-teal-600',
    accent: 'lime'
  },

  {
    id: 'islamic-portal',
    name: 'ZXH Islamic Portal',
    category: 'islamic',
    description: 'Quran, Hadith, Duas & Azkar.',
    link: 'https://zxh-islamic-portal.pages.dev/',
    icon: 'https://i.ibb.co/xxYhZsx/image-search-1777726817866.png',
    featured: false,
    tags: ['ISLAMIC'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'Tailwind', id: 'tailwind' }
    ],
    gradient: 'from-teal-500 to-emerald-700',
    accent: 'lime'
  },

  {
    id: 'wallpaper-pro',
    name: 'ZXH Wallpaper Pro',
    category: 'utility',
    description: 'Beautiful wallpapers for your device.',
    link: 'https://zxh-wallpaper-pro.pages.dev/',
    icon: 'https://i.postimg.cc/9XpnPdT7/IMG-20260117-005533.png',
    featured: false,
    tags: ['DESIGN'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'PWA', id: 'pwa' }
    ],
    gradient: 'from-zxh-violet to-zxh-magenta',
    accent: 'violet'
  },

  {
    id: 'social-reports',
    name: 'Social Media Reports',
    category: 'utility',
    description: 'Track social media insights & reports.',
    link: 'https://zxh-paid-hosting.gt.tc/?slug=zxh-social-reports',
    icon: 'https://i.ibb.co/ch8FQWd0/1000302305.jpg',
    featured: false,
    tags: ['ANALYTICS'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'Chart.js', id: 'chart' }
    ],
    gradient: 'from-zxh-gold to-zxh-magenta',
    accent: 'gold'
  },

  {
    id: 'whatsapp-tools',
    name: 'WhatsApp Tools',
    category: 'utility',
    description: 'Collection of WhatsApp utilities.',
    link: 'https://zxh-paid-hosting.gt.tc/?slug=zxh-whatsapp-tools',
    icon: 'https://i.ibb.co/vvHmBSnB/1000302752.png',
    featured: false,
    tags: ['UTILITY'],
    langs: [
      { name: 'HTML5', id: 'html' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'PHP', id: 'php' }
    ],
    gradient: 'from-[#25d366] to-emerald-700',
    accent: 'lime'
  }

];

/* Export for use in main.js */
window.ZXH_PROJECTS = ZXH_PROJECTS;