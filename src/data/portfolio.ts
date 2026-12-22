import {
  Atom,
  Blocks,
  BookOpen,
  Braces,
  BriefcaseBusiness,
  Code2,
  CodeXml,
  Coffee,
  Database,
  FileCode,
  FileCode2,
  Flame,
  GitBranch,
  GitMerge,
  GraduationCap,
  HeartHandshake,
  Layers,
  LayoutDashboard,
  Leaf,
  MonitorSmartphone,
  Mountain,
  Palette,
  PanelsTopLeft,
  Rocket,
  School,
  Server,
  Sparkles,
  Table2,
  Terminal,
  Triangle,
  Webhook,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'education'
  | 'experience'
  | 'projects'
  | 'services'
  | 'contact';

export type SocialId = 'github' | 'linkedin' | 'facebook' | 'email';

export interface NavItem {
  label: string;
  href: `#${SectionId}`;
  id: SectionId;
}

export interface SocialLink {
  id: SocialId;
  label: string;
  handle: string;
  href: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  location: string;
  availability: string;
  email: string;
  portfolioLabel: string;
  shortIntro: string;
}

export interface IntroContent {
  wordmark: string;
  subtitle: string;
  statusText: string;
  skipLabel: string;
}

export interface HeroContent {
  eyebrow: string;
  firstName: string;
  lastName: string;
  role: string;
  intro: string;
  primaryCta: { label: string; href: `#${SectionId}` };
  secondaryCta: { label: string; href: `#${SectionId}` };
  scrollLabel: string;
  idCard: {
    idNumber: string;
    role: string;
    clearance: string;
    issued: string;
    barcodeDigits: string;
  };
}

export interface AboutBadge {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface AboutContent {
  label: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  badges: AboutBadge[];
  portrait: string;
  portraitAlt: string;
  quote: string;
  statusTitle: string;
  statusText: string;
}

export interface EducationItem {
  id: string;
  index: string;
  title: string;
  institution: string;
  school?: string;
  field: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  editable?: boolean;
}

export interface EducationContent {
  label: string;
  title: string;
  subtitle: string;
  items: EducationItem[];
}

export interface Tech {
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export interface TechCategory {
  id: 'frontend' | 'backend' | 'database' | 'tools';
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: string;
  techs: Tech[];
}

export interface TechStackContent {
  label: string;
  title: string;
  subtitle: string;
  hubLabel: string;
  hubCaption: string;
  categories: TechCategory[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  description: string;
  bullets?: string[];
  technologies: string[];
  icon: LucideIcon;
  accent: 'emerald' | 'cyan';
}

export interface ExperienceContent {
  label: string;
  title: string;
  subtitle: string;
  items: ExperienceItem[];
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
}

export interface ProjectsContent {
  label: string;
  title: string;
  subtitle: string;
  items: Project[];
  liveLabel: string;
  codeLabel: string;
  comingSoonLabel: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  accent: 'emerald' | 'cyan';
  ctaLabel: string;
  ctaHref: `#${SectionId}`;
}

export interface ServicesContent {
  label: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
  includesLabel: string;
}

export interface ContactContent {
  label: string;
  title: string;
  subtitle: string;
  infoTitle: string;
  infoText: string;
  responseTime: string;
  locationLabel: string;
  emailLabel: string;
  socialsLabel: string;
  formTitle: string;
  formNote: string;
  submitLabel: string;
  sendingLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
  fields: {
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    subject: { label: string; placeholder: string };
    message: { label: string; placeholder: string };
  };
  errors: {
    name: string;
    email: string;
    emailInvalid: string;
    subject: string;
    message: string;
    messageShort: string;
    submit: string;
  };
}

export interface FooterContent {
  tagline: string;
  copyrightName: string;
  credit: string;
  quickLinksLabel: string;
  contactLabel: string;
  socialLabel: string;
}

export interface PortfolioData {
  profile: Profile;
  nav: NavItem[];
  socials: SocialLink[];
  sections: {
    intro: IntroContent;
    hero: HeroContent;
    about: AboutContent;
    education: EducationContent;
    techStack: TechStackContent;
    experience: ExperienceContent;
    projects: ProjectsContent;
    services: ServicesContent;
    contact: ContactContent;
    footer: FooterContent;
  };
}

const profile: Profile = {
  name: 'Chork Bora Yuth',
  firstName: 'CHORK BORA',
  lastName: 'YUTH',
  title: 'Full-Stack Developer',
  location: 'Cambodia',
  availability: 'Available for Opportunities',
  email: 'chorkbora4@gmail.com',
  portfolioLabel: 'Developer Portfolio',
  shortIntro:
    'I am a developer passionate about building modern, responsive, and user-friendly web applications. I work with frontend and backend technologies, focusing on clean interfaces, functional systems, and continuous learning.',
};

export const portfolio: PortfolioData = {
  profile,

  nav: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@bora4-netizen',
      href: 'https://github.com/bora4-netizen',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Chork Bora Yuth',
      href: 'https://www.linkedin.com/in/bora-chork',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Chork Bora Yuth',
      href: 'https://www.facebook.com/bora.chork',
    },
    {
      id: 'email',
      label: 'Email',
      handle: profile.email,
      href: `mailto:${profile.email}`,
    },
  ],

  sections: {
    intro: {
      wordmark: 'Portofolio',
      subtitle: 'FULL-STACK DEVELOPER',
      statusText: 'Initializing experience',
      skipLabel: 'Skip intro',
    },

    hero: {
      eyebrow: "Hello, I'm",
      firstName: 'CHORK BORA',
      lastName: 'YUTH',
      role: 'Full-Stack Developer',
      intro:
        'I build modern web applications from frontend to backend, combining clean interfaces, functional systems, and thoughtful details to create meaningful digital experiences.',
      primaryCta: { label: 'View Projects', href: '#projects' },
      secondaryCta: { label: 'Contact Me', href: '#contact' },
      scrollLabel: 'Scroll to explore',
      idCard: {
        idNumber: 'CBY-2026-001',
        role: 'FULL-STACK DEVELOPER',
        clearance: 'FULL-STACK',
        issued: '2026',
        barcodeDigits: '8 9 0 1 2 6 0 4 2 0 2 6',
      },
    },

    about: {
      label: 'ABOUT ME',
      title: 'About Me',
      subtitle: 'Transforming ideas into digital experiences.',
      paragraphs: [
        "I'm a passionate Full-Stack Developer who enjoys building modern web applications and exploring new technologies. My development journey focuses on creating responsive interfaces and reliable backend systems.",
        'I enjoy working with frontend frameworks, backend technologies, APIs, and databases. I believe the best way to improve is through continuous learning, practical projects, and solving real-world problems.',
      ],
      badges: [
        {
          title: 'Clean Interfaces',
          description: 'Thoughtful layouts and clear interactions.',
          icon: PanelsTopLeft,
        },
        {
          title: 'Learning by Building',
          description: 'Turning curiosity into working products.',
          icon: Blocks,
        },
        {
          title: 'Thoughtful Details',
          description: 'Small refinements that make experiences click.',
          icon: Sparkles,
        },
      ],
      portrait: '/images/bora-chork.png',
      portraitAlt: 'Portrait of Chork Bora Yuth, Full-Stack Developer',
      quote: 'Build with purpose. Refine with care.',
      statusTitle: 'Currently',
      statusText: 'Learning, building, and open to new opportunities.',
    },

    education: {
      label: 'EDUCATION',
      title: 'My Learning Journey',
      subtitle: 'A stepped path of curiosity, strong foundations, and continuous growth.',
      items: [
        {
          id: 'fsd',
          index: '01',
          title: 'Foundation Studies Division (FSD)',
          institution: 'PSE Institute',
          school: 'School of Business',
          field: 'Web Development',
          period: 'Currently Enrolled',
          status: 'Currently Enrolled',
          description:
            'Building a strong foundation in web development through hands-on coursework, collaborative projects, and business-focused digital skills.',
          highlights: ['Web Development', 'School of Business'],
          icon: GraduationCap,
        },
        {
          id: 'previous-1',
          index: '02',
          title: 'Previous Education',
          institution: 'Add institution name',
          field: 'Add field of study',
          period: 'Add years attended',
          status: 'Editable',
          description:
            'Add a short summary of your school, coursework, and notable achievements here.',
          highlights: [],
          icon: School,
          editable: true,
        },
        {
          id: 'previous-2',
          index: '03',
          title: 'Previous Education',
          institution: 'Add institution name',
          field: 'Add field of study',
          period: 'Add years attended',
          status: 'Editable',
          description:
            'Add a short summary of your school, coursework, and notable achievements here.',
          highlights: [],
          icon: BookOpen,
          editable: true,
        },
        {
          id: 'continuous-learning',
          index: '04',
          title: 'Continuous Learning',
          institution: 'Self-Directed Learning',
          field: 'Modern Web Technologies',
          period: 'Ongoing',
          status: 'Always Learning',
          description:
            'Continuously exploring new frameworks, backend architecture, and modern development practices through practical projects.',
          highlights: ['Web Development', 'Backend Development', 'Modern Web Technologies'],
          icon: Rocket,
        },
      ],
    },

    techStack: {
      label: 'TECH STACK',
      title: 'Technologies I Work With',
      subtitle: 'A connected toolkit for designing, building, and shipping complete web experiences.',
      hubLabel: 'TECH STACK',
      hubCaption: 'connected tools',
      categories: [
        {
          id: 'frontend',
          title: 'Frontend',
          subtitle: 'Interfaces that feel effortless',
          icon: PanelsTopLeft,
          accent: '#34D399',
          techs: [
            { name: 'React', description: 'Component-driven interfaces', icon: Atom, color: '#61DAFB' },
            { name: 'Vue.js', description: 'Progressive web UIs', icon: Triangle, color: '#42B883' },
            { name: 'Nuxt.js', description: 'Vue-powered full-stack apps', icon: Mountain, color: '#00DC82' },
            { name: 'JavaScript', description: 'Dynamic client-side logic', icon: Braces, color: '#F7DF1E' },
            { name: 'TypeScript', description: 'Typed, scalable code', icon: FileCode2, color: '#60A5FA' },
            { name: 'HTML5', description: 'Semantic structure', icon: FileCode, color: '#FB923C' },
            { name: 'CSS3', description: 'Responsive styling', icon: Palette, color: '#38BDF8' },
            { name: 'Tailwind CSS', description: 'Utility-first design', icon: Wind, color: '#2DD4BF' },
          ],
        },
        {
          id: 'backend',
          title: 'Backend',
          subtitle: 'Systems that stay reliable',
          icon: Server,
          accent: '#22D3EE',
          techs: [
            { name: 'Laravel', description: 'Elegant PHP backends', icon: Flame, color: '#FB7185' },
            { name: 'Spring Boot', description: 'Production Java APIs', icon: Leaf, color: '#86EFAC' },
            { name: 'PHP', description: 'Server-side scripting', icon: CodeXml, color: '#A5B4FC' },
            { name: 'Java', description: 'Object-oriented systems', icon: Coffee, color: '#FBBF24' },
            { name: 'REST API', description: 'Connected services', icon: Webhook, color: '#22D3EE' },
          ],
        },
        {
          id: 'database',
          title: 'Database',
          subtitle: 'Data that stays organized',
          icon: Database,
          accent: '#818CF8',
          techs: [
            { name: 'MySQL', description: 'Reliable relational stores', icon: Database, color: '#38BDF8' },
            { name: 'PostgreSQL', description: 'Advanced SQL databases', icon: Layers, color: '#A5B4FC' },
            { name: 'SQL', description: 'Data modeling & queries', icon: Table2, color: '#34D399' },
          ],
        },
        {
          id: 'tools',
          title: 'Tools',
          subtitle: 'A smooth development flow',
          icon: Terminal,
          accent: '#FBBF24',
          techs: [
            { name: 'Git', description: 'Version control workflow', icon: GitBranch, color: '#FB923C' },
            { name: 'GitHub', description: 'Collaboration & code review', icon: GitMerge, color: '#F8FAFC' },
            { name: 'VS Code', description: 'Daily development environment', icon: Code2, color: '#38BDF8' },
            { name: 'Vite', description: 'Lightning-fast builds', icon: Zap, color: '#C084FC' },
          ],
        },
      ],
    },

    experience: {
      label: 'EXPERIENCE',
      title: 'My Development Experience',
      subtitle: 'Practical moments where learning turned into real work and real impact.',
      items: [
        {
          id: 'toothsy',
          index: '01',
          role: 'Web Development Intern',
          organization: 'Toothsy Dental Clinic Project',
          type: 'Internship',
          period: '26 June – 28 July 2026',
          description:
            'Developed a responsive multi-page dental clinic website using Nuxt.js and Vue.js, focusing on user-friendly interfaces and structured web pages.',
          technologies: ['Nuxt.js', 'Vue.js'],
          icon: BriefcaseBusiness,
          accent: 'emerald',
        },
        {
          id: 'pse-volunteer',
          index: '02',
          role: 'Volunteer Support Student',
          organization: "Pour un Sourire d'Enfant (PSE)",
          type: 'Volunteer',
          period: 'December 2024',
          description:
            'Supported students and staff with learning resources and student information management.',
          bullets: [
            'Provided study materials through the system.',
            'Entered and managed student information.',
            'Responded to student requests.',
            'Supported basic system usage and information management.',
          ],
          technologies: [],
          icon: HeartHandshake,
          accent: 'cyan',
        },
      ],
    },

    projects: {
      label: 'MY WORK',
      title: 'Featured Projects',
      subtitle: "Some projects I've built through learning, experimentation, and teamwork.",
      liveLabel: 'Live Demo',
      codeLabel: 'GitHub',
      comingSoonLabel: 'Link coming soon',
      items: [
        {
          id: 'bora-portfolio',
          index: '01',
          title: 'Chork Bora Yuth Portfolio',
          category: 'PERSONAL PROJECT',
          description:
            'A modern developer portfolio featuring interactive 3D visuals, animations, and responsive design.',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js'],
          image: '/images/projects/bora-portfolio.svg',
          imageAlt: 'Preview of the Chork Bora Yuth Portfolio website with a dark emerald hero and developer ID card',
          liveUrl: 'https://bora-portfolio-jade.vercel.app/',
          githubUrl: '',
        },
        {
          id: 'cherry-cheeks',
          index: '02',
          title: 'Cherry Cheeks Cosmetic Shop',
          category: 'E-COMMERCE',
          description:
            'A cosmetic shopping website developed as part of a collaborative team project.',
          technologies: ['React', 'Vue.js', 'JavaScript'],
          image: '/images/projects/cherry-cheeks.svg',
          imageAlt: 'Preview of the Cherry Cheeks Cosmetics online shop with product cards',
          liveUrl: 'https://cherry-cheeks.vercel.app/about',
          githubUrl: '',
        },
        {
          id: 'swiftride',
          index: '03',
          title: 'SwiftRide',
          category: 'WEB APPLICATION',
          description:
            'A transportation application project focused on backend API integration and database management.',
          technologies: ['React', 'PostgreSQL', 'Docker'],
          image: '/images/projects/swiftride.svg',
          imageAlt: 'Preview of the SwiftRide transportation dashboard with a live route map',
          liveUrl: '',
          githubUrl: '',
        },
        {
          id: 'lumiere',
          index: '04',
          title: 'Lumière',
          category: 'BACKEND SYSTEM',
          description:
            'A backend development project focused on structured APIs and database integration.',
          technologies: ['Spring Boot', 'Java', 'MySQL'],
          image: '/images/projects/lumiere.svg',
          imageAlt: 'Preview of the Lumière backend system API dashboard and database architecture',
          liveUrl: '',
          githubUrl: '',
        },
      ],
    },

    services: {
      label: 'SERVICES',
      title: 'What I Can Build',
      subtitle:
        'Turning ideas into functional digital solutions through modern development technologies.',
      includesLabel: "What's included",
      items: [
        {
          id: 'website-development',
          index: '01',
          title: 'Website Development',
          tagline: 'A polished home for your idea.',
          description:
            'Modern, responsive, and user-friendly websites designed to help individuals and businesses establish their online presence.',
          features: [
            'Responsive Website Design',
            'Frontend Development',
            'Backend Integration',
            'API Integration',
            'Database Integration',
          ],
          image: '/images/services/website-development.svg',
          imageAlt: 'Responsive website shown on laptop, tablet, and phone mockups in emerald light',
          icon: MonitorSmartphone,
          accent: 'emerald',
          ctaLabel: 'Build your website',
          ctaHref: '#contact',
        },
        {
          id: 'web-application-development',
          index: '02',
          title: 'Web Application Development',
          tagline: 'Software that works as hard as you do.',
          description:
            'Functional web applications with structured backend systems, database management, and interactive user experiences.',
          features: [
            'Admin Dashboards',
            'CRUD Systems',
            'REST API Development',
            'Authentication',
            'Database Management',
          ],
          image: '/images/services/web-application-development.svg',
          imageAlt: 'Web application dashboard mockup with charts, tables, and API status panels',
          icon: LayoutDashboard,
          accent: 'cyan',
          ctaLabel: 'Plan your application',
          ctaHref: '#contact',
        },
      ],
    },

    contact: {
      label: 'CONTACT',
      title: "Let's Work Together",
      subtitle: "Have a project idea or an opportunity? I'd love to hear from you.",
      infoTitle: "Have an idea? Let's build it.",
      infoText:
        "I'm open to internships, junior developer roles, freelance projects, and collaborative learning opportunities. Tell me what you have in mind and I'll get back to you as soon as I can.",
      responseTime: 'Usually replies within 24–48 hours',
      locationLabel: 'Location',
      emailLabel: 'Email',
      socialsLabel: 'Find me online',
      formTitle: 'Send a message',
      formNote: 'Fill in the details below and let’s start the conversation.',
      submitLabel: 'Send Message',
      sendingLabel: 'Sending...',
      successTitle: 'Message sent successfully',
      successMessage: "Thanks for reaching out! I'll get back to you soon.",
      resetLabel: 'Send another message',
      fields: {
        name: { label: 'Name', placeholder: 'Your full name' },
        email: { label: 'Email', placeholder: 'you@example.com' },
        subject: { label: 'Subject', placeholder: 'Project inquiry, opportunity, hello...' },
        message: { label: 'Message', placeholder: 'Tell me a little about your idea or opportunity...' },
      },
      errors: {
        name: 'Please enter your name.',
        email: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        subject: 'Please add a subject.',
        message: 'Please write a short message.',
        messageShort: 'Your message should be at least 10 characters.',
        submit: 'Something went wrong while sending your message. Please try again or email me directly.',
      },
    },

    footer: {
      tagline: 'Building thoughtful digital experiences from frontend to backend.',
      copyrightName: 'CHORK BORA YUTH',
      credit: 'Designed and developed with passion by CHORK BORA YUTH.',
      quickLinksLabel: 'Explore',
      contactLabel: 'Get in touch',
      socialLabel: 'Connect',
    },
  },
};
