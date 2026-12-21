// ============================================================================
// CENTRALIZED PORTFOLIO DATA
// Edit this single file to update all text, projects, skills, education,
// social links, and contact settings displayed across your portfolio.
// ============================================================================

export interface NavLinkItem {
  id: 'home' | 'about' | 'education' | 'skills' | 'works' | 'experience' | 'contact';
  label: string;
}

export interface PersonalIdentity {
  name: string;
  initials: string;
  profession: string;
  location?: string;
  email: string;
  introduction: string;
  currentInterest: string;
  profileImage: string;
  profileImageAlt: string;
  resumeUrl?: string;
  resumeDownloadName?: string;
}

export interface HeroContent {
  greetingPrefix: string;
  supportingHeading: string;
  introductionLabel: string;
  currentFocusLabel: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  resumeCtaLabel: string;
  scrollIndicatorLabel: string;
  editionLabel: string;
  marqueeItems: string[];
}

export interface AboutContent {
  kicker: string;
  heading: string;
  leadStatement?: string;
  paragraphs: string[];
  details: {
    label: string;
    value: string;
  }[];
}

export interface ProjectGalleryItem {
  type: 'image' | 'specimen';
  src?: string;
  alt: string;
  caption: string;
  specimenLabel?: string;
  specimenNotes?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tag?: string;
  category?: string;
  year?: string;
  description?: string;
  extendedOverview?: string;
  technologies?: string[];
  highlightsHeading?: string;
  highlights?: string[];
  sectionsHeading?: string;
  sections?: {
    name: string;
    detail: string;
  }[];
  deployment?: string;
  note?: string;
  coverImage: string;
  coverAlt: string;
  aspectClass: string;
  liveUrl?: string;
  sourceUrl?: string;
  gallery: ProjectGalleryItem[];
}

export interface WorksContent {
  kicker: string;
  heading: string;
  description?: string;
  caseStudyLabel: string;
  previewLabel: string;
  sourceLabel: string;
}

export interface SkillEntry {
  name: string;
  focus: 'Primary' | 'Core' | 'Working';
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillEntry[];
}

export interface SkillsContent {
  kicker: string;
  heading: string;
  description?: string;
}

export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  degree: string;
  specialization: string;
  startYear: string;
  graduationYear: string;
  location?: string;
  achievements: string[];
}

export interface EducationContent {
  kicker: string;
  heading: string;
  description?: string;
}

export interface ExperienceEntry {
  id: string;
  type:
    | 'Internship'
    | 'Internship & Certification'
    | 'Freelance'
    | 'Certification'
    | 'Course Certification'
    | 'Technical Achievement'
    | 'Competition'
    | 'Professional Experience';
  title: string;
  organization?: string;
  period: string;
  summary: string;
}

export interface ExperienceContent {
  kicker: string;
  heading: string;
  description?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ContactConfig {
  kicker: string;
  heading: string;
  subheading: string;
  directEmailLabel: string;
  socialsLabel: string;
  submitLabel: string;
  submittingLabel: string;
  validationNote: string;
  /**
   * Optional form endpoint (e.g. Formspree URL: "https://formspree.io/f/your_id").
   * Leave empty while unconfigured; the form validates inputs and provides a
   * direct email client handoff without falsely reporting delivery.
   */
  submissionEndpoint: string;
}

// ----------------------------------------------------------------------------
// 1. NAVIGATION
// ----------------------------------------------------------------------------
export const navigationItems: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'works', label: 'Works' },
  { id: 'experience', label: 'Experience' },
];

export const contactNavItem: NavLinkItem = {
  id: 'contact',
  label: 'Contact',
};

// ----------------------------------------------------------------------------
// 2. PERSONAL IDENTITY & HERO
// ----------------------------------------------------------------------------
export const personalIdentity: PersonalIdentity = {
  name: 'Praveen Patnana',
  initials: 'PP',
  profession: 'Developer · Prompt Engineer · Technology Enthusiast',
  email: 'patnanapraveen22@gmail.com',
  introduction:
    'From building web applications to engineering effective AI prompts, I enjoy experimenting with ideas, learning emerging technologies and transforming concepts into functional digital experiences. I explore the intersection of technology, creativity and problem-solving.',
  currentInterest:
    'Currently expanding my knowledge in web development, AI-assisted development and database technologies.',
  profileImage: '/uploads/images/profile.jpg',
  profileImageAlt: 'Portrait photo of Praveen Patnana',
  resumeUrl: '/uploads/resume/Praveen_Patnana_Resume.pdf',
  resumeDownloadName: 'Praveen_Patnana_Resume.pdf',
};

export const heroContent: HeroContent = {
  greetingPrefix: "Hello, I'm",
  supportingHeading: 'Building ideas into digital experiences.',
  introductionLabel: 'Introduction',
  currentFocusLabel: 'Current Focus',
  primaryCtaLabel: 'Explore Works',
  secondaryCtaLabel: 'Get in Touch',
  resumeCtaLabel: 'Download Resume',
  scrollIndicatorLabel: 'Scroll to explore',
  editionLabel: 'Personal Portfolio',
  marqueeItems: [
    'Works',
    'Web Development',
    'Prompt Engineering',
    'Digital Experiences',
  ],
};

// ----------------------------------------------------------------------------
// 3. ABOUT ME
// ----------------------------------------------------------------------------
export const aboutContent: AboutContent = {
  kicker: 'Profile & Background',
  heading: 'A little about me.',
  paragraphs: [
    'I am a Computer Science and Engineering student who enjoys turning concepts into reliable, full-stack web applications. My work spans responsive front-end interfaces, RESTful back-end services with Node.js and Express, and practical database architecture across both document-based systems like MongoDB and structured relational databases like MySQL.',
    'Beyond writing code, I focus on taking applications from idea through testing and live deployment—managing version control and automation on GitHub, testing and validating APIs with Postman, and shipping projects across platforms like Vercel, Netlify, and Render.',
    'I pair strong fundamentals with prompt engineering and AI-assisted development workflows to iterate thoughtfully, debug faster, and solve real problems cleanly. Outside of coursework and internships, I stay curious by exploring emerging technologies, attending workshops, and collaborating on projects that push my craft forward.',
  ],
  details: [
    {
      label: 'Technical Interests',
      value: 'Prompt engineering, database architecture and exploration, and adopting emerging web and AI technologies.',
    },
    {
      label: 'Hobbies',
      value: 'Listening to music, traveling, watching movies, and exploring anime.',
    },
  ],
};

// ----------------------------------------------------------------------------
// 4. WORKS / PROJECTS
// ----------------------------------------------------------------------------
export const worksContent: WorksContent = {
  kicker: 'Selected Projects',
  heading: 'Works',
  caseStudyLabel: 'Case Study',
  previewLabel: 'Preview',
  sourceLabel: 'Source',
};

export const projectsData: ProjectItem[] = [
  {
    id: 'zipora',
    title: 'Zipora',
    tag: 'URL Shortener',
    description:
      'A minimal, fast URL shortener that turns long web links into short, readable, shareable URLs with persistent SQLite storage and instant redirects.',
    extendedOverview:
      'Zipora is a minimal, fast full-stack URL shortener that transforms long web links into clean, readable, shareable URLs. It extracts meaningful keywords from destination paths to create human-friendly slugs, enforces validation across both the frontend and backend, and serves reliable HTTP 302 redirects backed by persistent SQLite storage.',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Lucide Icons',
      'Node.js',
      'Express',
      'SQLite',
      'Vite',
    ],
    highlightsHeading: 'Key Features',
    highlights: [
      'Readable custom slugs extracted from URL paths—stripping filler words and tracking parameters into clean hyphenated lowercase paths (e.g., /interior-design, /wireless-headphones)',
      'Automatic uniqueness handling that appends numeric suffixes (-2, -3) when taken or generates a clean two-word slug when no keywords are present',
      'Persistent SQLite storage (data/zipora.db) serving instant HTTP 302 redirects for every shortened link',
      'One-click copy with instant feedback alongside a direct Open button to launch shortened links in a new tab',
      'Strict frontend and backend URL validation blocking empty inputs, spaces, invalid domains, and unsafe schemes',
    ],
    sectionsHeading: 'API Endpoints',
    sections: [
      {
        name: 'POST /api/shorten',
        detail:
          'Validates the incoming URL and creates or returns the shortened link ({ slug, shortUrl, originalUrl })',
      },
      {
        name: 'GET /:slug',
        detail:
          'Looks up the slug in SQLite and redirects visitors to the original URL with HTTP 302 Found',
      },
    ],
    deployment: 'Hosted on Render.',
     note:
      'This project is deployed using a free hosting service. It may take a few moments to load initially. Please wait a little while, and the page will appear automatically.',
    coverImage: '/uploads/images/zipora.jpg',
    coverAlt: 'Minimalist laptop on a sunlit oak desk displaying the Zipora URL shortener interface',
    aspectClass: 'aspect-[16/10]',
    liveUrl: 'https://zipora-5fu7.onrender.com',
    gallery: [
      {
        type: 'image',
        src: '/uploads/images/zipora.jpg',
        alt: 'Zipora URL shortener web interface on a laptop',
        caption: 'Zipora (URL Shortener)',
      },
    ],
  },
  {
    id: 'gridrush',
    title: 'GridRush',
    tag: 'Tic-Tac-Toe Game',
    description:
      'A modern, minimalist Tic-Tac-Toe web game featuring Computer AI with three difficulty levels, Player vs Player mode, animated SVG marks, synthesized sound effects, and live score tracking.',
    extendedOverview:
      'GridRush is a modern, minimalist Tic-Tac-Toe web application engineered as a zero-backend, client-side experience. Players can switch between local Player vs Player matches and three AI difficulty tiers powered by Minimax with alpha-beta pruning—complete with animated SVG stroke-draw marks, synthesized Web Audio API sound effects, keyboard accessibility, and persistent session scores.',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Lucide React',
      'Web Audio API',
      'localStorage',
    ],
    highlightsHeading: 'Key Features',
    highlights: [
      'Guided setup flow letting players choose between Computer Mode (Easy, Medium, Hard) or Player vs Player with selectable X and O symbols',
      'Interactive 3×3 board with animated SVG stroke-draw marks, hover previews, highlighted winning cells, and an animated winning strike-through line',
      'Quick rematch flow allowing players to click anywhere on a finished board to start the next round while keeping the session scoreboard intact',
      'Live status banner and localStorage-backed scoreboard tracking X wins, draws, and O wins with automatic reset when restarting or changing modes',
      'Synthesized Web Audio API sound effects for moves, wins, draws, and UI taps, paired with a mute/unmute toggle and prefers-reduced-motion support',
    ],
    sectionsHeading: 'Game Modes & AI',
    sections: [
      {
        name: 'Easy AI',
        detail: 'Random valid moves designed for casual play',
      },
      {
        name: 'Medium AI',
        detail: 'Takes immediate winning moves while balancing Minimax tactics with randomness',
      },
      {
        name: 'Hard AI',
        detail: 'Optimal Minimax algorithm with alpha-beta pruning and depth-based scoring',
      },
      {
        name: 'Player vs Player',
        detail: 'Two-player local play on the same device with customizable X and O assignments',
      },
    ],
    deployment: 'Deployed on Netlify as a static client-side application (no backend required).',
    coverImage: '/uploads/images/gridrush.jpg',
    coverAlt: 'Minimalist travertine Tic-Tac-Toe game board representing GridRush',
    aspectClass: 'aspect-[4/3]',
    liveUrl: 'https://gridrush-on.netlify.app/',
    gallery: [
      {
        type: 'image',
        src: '/uploads/images/gridrush.jpg',
        alt: 'GridRush Tic-Tac-Toe game visual',
        caption: 'GridRush (Tic-Tac-Toe Game)',
      },
    ],
  },
  {
    id: 'libvault',
    title: 'LibVault',
    tag: 'Library Management System',
    description:
      'A full-stack library portal for managing books, members, checkouts and returns, overdue fines (₹ INR), role-based staff access, and exportable reports—powered by TiDB Cloud.',
    extendedOverview:
      'LibVault is a full-stack smart library management portal built to unify book catalogs, member registries, daily checkouts and returns, overdue fines (in ₹ INR), and reporting in one secure workspace. Backed by TiDB Cloud (MySQL-compatible over TLS) and protected by JWT role-based authentication, it automates borrowing rules, fine assessment, notifications, and multi-format report exports.',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'React Router',
      'Axios',
      'jsPDF',
      'Node.js',
      'Express.js',
      'TiDB Cloud (MySQL)',
      'mysql2',
      'JWT',
      'bcryptjs',
      'Zod',
      'Helmet',
    ],
    highlightsHeading: 'Key Capabilities',
    highlights: [
      'Live overview dashboard tracking total/available copies, borrowed and overdue books, active members, outstanding fines (₹), upcoming returns, and starter catalog seeding',
      'Complete book catalog management with auto-generated BK IDs, ISBN/rack tracking, cover uploads, advanced search/filtering, and safe deletion guards for checked-out copies',
      'Member registry with auto-generated MEM IDs, membership types (Student, Faculty, Staff, General), expiry/status controls, and per-member circulation and fine history',
      'Automated issue and return workflows enforcing active membership, borrowing limits, copy availability, and overdue fine calculation (₹/day) across a permanent ledger',
      'Indian Rupee (₹) fine management supporting full/partial payments, counter remarks, documented waivers, and automated overdue/expiry notifications',
      '10 live reports—including inventory, overdue, monthly statistics, and fine collection—exportable to PDF, Excel (.xlsx), or Print alongside configurable library settings',
    ],
    sectionsHeading: 'Staff Roles & Permissions',
    sections: [
      {
        name: 'Super Admin',
        detail:
          'Full access to staff accounts, library settings, starter catalog, reports, books, members, loans, and fines',
      },
      {
        name: 'Librarian',
        detail:
          'Manage books and members, issue and return books, collect or waive fines, and view/export reports',
      },
      {
        name: 'Assistant Librarian',
        detail:
          'View catalog, members, and fines, issue and return books, and monitor borrowing history and notifications',
      },
    ],
    deployment:
      'Hosted on Render with TiDB Cloud (MySQL-compatible over TLS) for persistent storage and bcryptjs/JWT/Zod/Helmet API security.',
    note:
      'This project is deployed using a free hosting service. It may take a few moments to load initially. Please wait a little while, and the page will appear automatically.',
    coverImage: '/uploads/images/libvault.jpg',
    coverAlt: 'Serene modern architectural library representing LibVault library management system',
    aspectClass: 'aspect-[4/3]',
    liveUrl: 'https://library-management-system-58fw.onrender.com',
    gallery: [
      {
        type: 'image',
        src: '/uploads/images/libvault.jpg',
        alt: 'LibVault library management system visual',
        caption: 'LibVault (Library Management System)',
      },
    ],
  },
  {
    id: 'infinite-design-studio',
    title: 'In Finite Design Studios',
    tag: 'Architecture & Interior Design',
    description:
      'A contemporary architecture and interior design portfolio showcasing residential, hospitality, healthcare, and institutional projects through refined layouts and visual storytelling.',
    extendedOverview:
      'In Finite Design Studios is a contemporary architecture and interior design portfolio website highlighting residential, hospitality, healthcare, and institutional spaces. Shaped around spatial elegance, material expression, and experiential architecture, the site delivers calm, editorial storytelling with fluid navigation, immersive project viewing, and responsive performance across devices.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    highlights: [
      'Visual storytelling tailored for architectural photography and spatial narratives',
      'Refined editorial layouts expressing the studio’s design philosophy',
      'Immersive project viewing experience with smooth navigation across works',
      'Responsive, performance-optimized experience across mobile, tablet, and desktop',
    ],
    sections: [
      {
        name: 'Works',
        detail: 'Residential, hospitality, healthcare, and institutional projects',
      },
      {
        name: 'The Collective',
        detail: 'Studio team members and creative leadership',
      },
      {
        name: 'Services',
        detail: 'Architecture and interior design expertise and offerings',
      },
      {
        name: 'Contact',
        detail: 'Studio details and project inquiry form',
      },
    ],
    deployment: 'Deployed via Netlify with automatic CI/CD from GitHub.',
    coverImage: '/uploads/images/in-finite-design-studios.jpg',
    coverAlt: 'Architect sketching floor plans and elevations with a fine-liner pen and brass scale ruler on a sunlit oak drafting table',
    aspectClass: 'aspect-[16/10]',
    liveUrl: 'https://in-finite-design-studios.netlify.app/',
    gallery: [
      {
        type: 'image',
        src: '/uploads/images/in-finite-design-studios.jpg',
        alt: 'Architect drawing building plans and elevations at a drafting table',
        caption: 'In Finite Design Studios (Architecture & Interior Design)',
      },
    ],
  },
  {
    id: 'dineflow',
    title: 'DineFlow',
    tag: 'Smart Dining System',
    description:
      'A modern, frontend-only smart dining platform featuring QR table ordering, a 28-dish digital menu, automatic GST billing (₹), live 6-step order tracking, and dedicated Owner and Kitchen portals.',
    extendedOverview:
      'DineFlow is a responsive, frontend-only Smart Dining System designed to run seamlessly in the browser with no backend, database, or API keys required. Guests scan table QR links to browse a customizable 28-dish menu, review GST-calculated bills in Indian Rupees (₹), and follow a live 6-step order timeline—while Owner and Kitchen portals handle demo analytics, orders, menu management, downloadable QR code PNGs, printable invoices, and color-coded kitchen tickets using local browser storage.',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'React Router',
      'Framer Motion',
      'Lucide React',
      'Recharts',
      'QRCode',
    ],
    highlightsHeading: 'Key Features',
    highlights: [
      'Digital menu featuring 28 dishes across 7 categories with search, category tabs, Veg/Non-Veg filters, availability toggles, spice levels, add-ons, and special cooking instructions',
      'QR table ordering that reads table parameters from URLs (e.g., /menu?table=T01) alongside a built-in demo table selector',
      'Cart and checkout with quantity controls, cooking notes, and automatic 5% GST breakdown (CGST 2.5% + SGST 2.5%) in Indian Rupees (₹)',
      'Client-side order confirmation and 6-step live order tracking timeline (Order Placed → Order Accepted → Preparing → Ready to Serve → Served → Completed)',
      'Owner portal with Recharts sales analytics, order management, menu editor with FileReader image uploads, downloadable labeled QR code PNGs, and printable GST invoices',
      'Status color-coded Kitchen Display System displaying table numbers, quantities, add-ons, cooking notes, and one-click stage advancement',
    ],
    sectionsHeading: 'Architecture & Portals',
    sections: [
      {
        name: 'Customer Experience',
        detail:
          'Home, Menu, Cart, Checkout, Order Confirmation, and 6-step Track Order flow with responsive navigation',
      },
      {
        name: 'Owner Portal',
        detail:
          'Demo dashboard analytics, Orders, Menu Items, Tables & QR PNG generator, and printable Billing & Receipts',
      },
      {
        name: 'Kitchen Display',
        detail:
          'Dedicated live ticket board for advancing dishes through preparation stages with full cooking instructions',
      },
      {
        name: 'Browser Storage',
        detail:
          'Pre-seeded localStorage and sessionStorage state (simulated locally per browser/device with a demo-only admin sign-in)',
      },
    ],
    deployment:
      'Deployed on Netlify as a static frontend-only site with SPA routing (no backend, database, or environment variables required).',
    note:
      'DineFlow has no database and runs entirely in the browser. On first load, it is pre-filled with realistic demo details from src/data/seedData.ts.',
    coverImage: '/uploads/images/dineflow.jpg',
    coverAlt:
      'Sunlit oak restaurant table with plated modern Indian dish, linen napkin, ceramic tumbler, and a wooden tabletop QR menu stand representing DineFlow',
    aspectClass: 'aspect-[16/10]',
    liveUrl: 'https://dineflow-website.netlify.app/',
    gallery: [
      {
        type: 'image',
        src: '/uploads/images/dineflow.jpg',
        alt: 'DineFlow smart dining system restaurant table with QR menu',
        caption: 'DineFlow (Smart Dining System)',
      },
    ],
  },
  {
    id: 'easycalc',
    title: 'EasyCalc',
    tag: 'Simple Calculator',
    description:
      'A clean, beginner-friendly calculator built with HTML, CSS, and JavaScript that handles addition, subtraction, multiplication, and division with responsive styling and division-by-zero handling.',
    extendedOverview:
      'EasyCalc is a simple, beginner-friendly web calculator created to practice core JavaScript logic and fundamental web development concepts. Using two numeric inputs, straightforward conditional checks, and responsive styling, it handles addition, subtraction, multiplication, and division cleanly—including safe division-by-zero feedback—with no backend, database, or external dependencies.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    highlightsHeading: 'Key Features',
    highlights: [
      'Supports four core mathematical operations: addition (+), subtraction (−), multiplication (×), and division (÷)',
      'Clean, responsive interface with two number input fields, operation selection, and Calculate/Clear controls',
      'Instant result display with graceful handling for division by zero',
      'Lightweight client-side build requiring no backend, database, or external libraries',
    ],
    sectionsHeading: 'Concepts & Roadmap',
    sections: [
      {
        name: 'Programming Concepts',
        detail:
          'Variables (let), functions, if-else conditional logic, arithmetic operators, event handling, and user input validation',
      },
      {
        name: 'Project Objective',
        detail:
          'Understand foundational JavaScript logic through clear, readable code rather than complex abstractions',
      },
      {
        name: 'Future Improvements',
        detail:
          'Percentage calculations, decimal support, keyboard input, refined UI design, and calculation history',
      },
    ],
    deployment:
      'Deployed on Netlify as a static web application (no backend or database required).',
    coverImage: '/uploads/images/easycalc.jpg',
    coverAlt:
      'Minimalist matte off-white desktop calculator resting on a sunlit oak desk beside a linen notebook and mechanical pencil representing EasyCalc',
    aspectClass: 'aspect-[4/3]',
    liveUrl: 'https://easycalc-simple-calculator.netlify.app/',
    gallery: [
      {
        type: 'image',
        src: '/uploads/images/easycalc.jpg',
        alt: 'EasyCalc simple calculator visual',
        caption: 'EasyCalc (Simple Calculator)',
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. SKILLS & TECHNOLOGIES
// ----------------------------------------------------------------------------
export const skillsContent: SkillsContent = {
  kicker: 'Capabilities & Stack',
  heading: 'Skills & technologies.',
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      { name: 'C', focus: 'Working' },
      { name: 'Java', focus: 'Working' },
      { name: 'Python', focus: 'Working' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      { name: 'HTML', focus: 'Primary' },
      { name: 'CSS', focus: 'Primary' },
      { name: 'JavaScript', focus: 'Primary' },
      { name: 'Responsive UI Design', focus: 'Primary' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      { name: 'Node.js', focus: 'Primary' },
      { name: 'Express.js', focus: 'Core' },
      { name: 'REST APIs', focus: 'Primary' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'MongoDB (Mongoose)', focus: 'Primary' },
      { name: 'MySQL', focus: 'Core' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    items: [
      { name: 'Git & GitHub', focus: 'Primary' },
      { name: 'Postman', focus: 'Core' },
      { name: 'Netlify', focus: 'Core' },
      { name: 'Vercel', focus: 'Core' },
      { name: 'Render', focus: 'Core' },
      { name: 'VS Code', focus: 'Primary' },
    ],
  },
  {
    id: 'ai-workflows',
    title: 'AI & Creative Workflows',
    items: [
      { name: 'Prompt Engineering', focus: 'Primary' },
      { name: 'AI-Assisted Development', focus: 'Primary' },
      { name: 'Automated Deployment Workflows', focus: 'Core' },
      { name: 'Canva', focus: 'Core' },
      { name: 'CapCut', focus: 'Core' },
    ],
  },
];

// ----------------------------------------------------------------------------
// 6. EDUCATION (Schooling -> Intermediate -> Engineering / B.Tech)
// ----------------------------------------------------------------------------
export const educationContent: EducationContent = {
  kicker: 'Academic Foundation',
  heading: 'Education.',
};

export const educationData: EducationEntry[] = [
  {
    id: 'edu-btech',
    level: 'Under Graduation — Engineering',
    institution: 'Baba Institute of Technology and Sciences',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science and Engineering',
    startYear: 'November 2022',
    graduationYear: 'April 2026',
    achievements: ['CGPA: 7.0'],
  },
  {
    id: 'edu-intermediate',
    level: 'Intermediate — Higher Secondary (10+2)',
    institution: 'Vedantha Junior College',
    degree: 'Intermediate (MPC)',
    specialization: 'Mathematics, Physics & Chemistry',
    startYear: 'June 2020',
    graduationYear: 'March 2022',
    achievements: ['Percentage: 57.8%'],
  },
  {
    id: 'edu-ssc',
    level: 'Schooling — Secondary Education',
    institution: 'Sree Vidya School',
    degree: 'Secondary School (Board of Secondary Education)',
    specialization: 'Secondary Curriculum Foundations',
    startYear: 'June 2019',
    graduationYear: 'March 2020',
    achievements: ['Percentage: 93%'],
  },
];

// ----------------------------------------------------------------------------
// 7. INTERNSHIPS, EXPERIENCE & CERTIFICATIONS
// Leave empty (`[]`) to hide this section automatically, or edit/add entries below.
// ----------------------------------------------------------------------------
export const experienceContent: ExperienceContent = {
  kicker: 'Internships & Certifications',
  heading: 'Internships & Experience.',
};

export const experienceData: ExperienceEntry[] = [
  {
    id: 'exp-teach-maven',
    type: 'Internship & Certification',
    title: 'Full Stack Developer Intern',
    organization: 'Teach Maven',
    period: 'May 2025 — June 2025',
    summary:
      'Built clean, reusable UI components while maintaining consistent design patterns for readability and scalability. Enhanced user experience with form validation, hover effects, and smooth navigation animations. Earned the Certified Full Stack Developer credential upon completion.',
  },
  {
    id: 'exp-smart-internz',
    type: 'Internship & Certification',
    title: 'Full Stack Developer Intern',
    organization: 'Smart Internz',
    period: 'May 2024 — July 2024',
    summary:
      'Developed full-stack web applications using HTML, CSS, JavaScript, Node.js, Express, and MongoDB. Collaborated on real-time projects implementing both front-end UI and back-end REST API functionality. Earned the Certified Full Stack Developer credential as part of the program.',
  },
  {
    id: 'cert-python',
    type: 'Course Certification',
    title: 'Fundamentals of Python Programming',
    organization: 'LinkedIn Learning',
    period: 'Completed',
    summary: 'Foundational coursework covering core Python syntax and programming fundamentals.',
  },
  {
    id: 'cert-java',
    type: 'Course Certification',
    title: 'Fundamentals of Java Programming',
    organization: 'LinkedIn Learning',
    period: 'Completed',
    summary: 'Foundational coursework covering core Java syntax, object-oriented principles, and programming fundamentals.',
  },
  {
    id: 'cert-c',
    type: 'Course Certification',
    title: 'Fundamentals of C Programming',
    organization: 'LinkedIn Learning',
    period: 'Completed',
    summary: 'Foundational coursework covering core C syntax, control flow, and structured programming fundamentals.',
  },
  {
    id: 'cert-aiml-workshop',
    type: 'Course Certification',
    title: 'Workshop on AI/ML',
    organization: 'JNTUGV',
    period: 'Completed',
    summary: 'Participated in an academic workshop exploring Artificial Intelligence and Machine Learning fundamentals.',
  },
];

// ----------------------------------------------------------------------------
// 8. SOCIAL LINKS & CONTACT
// ----------------------------------------------------------------------------
export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/praveenpatnana-stack',
    handle: 'github.com/praveenpatnana-stack',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/praveen-patnana-092307289?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    handle: 'linkedin.com/in/praveen-patnana',
  },
];

export const contactConfig: ContactConfig = {
  kicker: 'Contact & Inquiries',
  heading: "Let's create something interesting.",
  subheading:
    'Available for thoughtful collaborations, creative engineering inquiries, and conversations about digital craft.',
  directEmailLabel: 'Direct Email',
  socialsLabel: 'Profiles',
  submitLabel: 'Send Message',
  submittingLabel: 'Sending...',
  validationNote: 'All fields are validated before submission.',
  submissionEndpoint: '',
};
