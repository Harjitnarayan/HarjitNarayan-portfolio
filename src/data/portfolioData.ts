/**
 * EDITABLE PORTFOLIO CONFIGURATION
 * ---------------------------------
 * Update any text, skills, projects, design showcase items, education entries,
 * or contact links here. All UI sections render directly from this file.
 */

export interface SkillGroup {
  id: string;
  category: string;
  tagline: string;
  accent: 'lime' | 'purple' | 'teal';
  iconName: 'Shield' | 'Code2' | 'Palette';
  items: {
    name: string;
    note: string;
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  isPlaceholderImage: boolean;
  mockupType?: 'stylenest' | 'dinedash';
  technologies: string[];
  features: string[];
  /** Replace null with your real repository URL when ready, e.g. "https://github.com/username/repo" */
  githubUrl: string | null;
  /** Replace null with your live demo / case study URL when ready */
  liveUrl: string | null;
  accentColor: 'lime' | 'purple' | 'teal';
}

export type DesignCategory =
  | 'All'
  | 'UI/UX Concepts'
  | 'Website Interfaces'
  | 'Figma Prototypes'
  | 'Graphic Design'
  | 'Social Media Creatives'
  | 'Video Editing';

export interface DesignShowcaseItem {
  id: string;
  title: string;
  category: Exclude<DesignCategory, 'All'>;
  tool: string;
  summary: string;
  image?: string;
  palette: [string, string, string];
  aspect: 'tall' | 'wide' | 'square';
  isPlaceholder: boolean;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  status: string;
  period: string; // Editable placeholder period
  location: string;
  highlights: string[];
}

export interface BeyondCodingItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  iconName: 'Compass' | 'Sparkles' | 'Film' | 'Cpu' | 'Layers';
}

export const portfolioData = {
  personal: {
    name: 'M S HARJIT NARAYAN',
    firstName: 'M S Harjit',
    lastName: 'Narayan',
    eyebrow: 'CYBERSECURITY | DEVELOPMENT | DESIGN',
    heroHeadline: 'BUILDING SECURE. DESIGNING BETTER. CREATING DIGITAL EXPERIENCES.',
    heroIntro:
      "I'm M S Harjit Narayan, a Computer Science student passionate about cybersecurity, web development, and UI/UX design. I enjoy combining technology and creativity to build meaningful digital experiences.",
    pillars: [
      'I UNDERSTAND TECHNOLOGY.',
      'I BUILD DIGITAL SOLUTIONS.',
      'I THINK CREATIVELY.',
    ],
    profileImage: './images/harjit-profile.jpg',
    profileImageAlt: 'Portrait of M S Harjit Narayan',
    aboutHeading: 'A LITTLE ABOUT ME',
    aboutParagraphs: [
      "I'm a third-year Computer Science student specializing in Cybersecurity. I'm passionate about understanding how technology works, building useful web applications, and designing intuitive user experiences.",
      'I enjoy exploring cybersecurity concepts, developing creative projects, experimenting with UI/UX design, and continuously learning new technologies.',
      'My goal is to combine technical knowledge with creative thinking to build secure, functional, and user-friendly digital solutions.',
    ],
    identityRoles: [
      '3rd-Year Computer Science Student',
      'Cybersecurity Enthusiast',
      'Aspiring Cybersecurity Engineer',
      'Web Developer',
      'UI/UX Designer',
      'Creative Designer',
    ],
    interests: [
      'Cybersecurity',
      'Web Development',
      'UI/UX Design',
      'Graphic Design',
      'Video Editing',
      'Technology and Innovation',
    ],
    designTools: ['Figma'],
    personalCard: [
      { label: 'Focus', value: 'B.Tech CS (Cybersecurity)' },
      { label: 'Academic Year', value: '3rd Year Undergraduate' },
      { label: 'Institution', value: 'SRMIST, Ramapuram' },
      { label: 'Design Tool', value: 'Figma' },
      { label: 'Status', value: 'Open to Collaborations & Internships' },
    ],
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Designs', href: '#designs' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],

  skills: [
    {
      id: 'cybersecurity',
      category: 'Cybersecurity',
      tagline: 'Defense-first mindset, system inspection & security architecture',
      accent: 'lime',
      iconName: 'Shield',
      items: [
        { name: 'Information Security', note: 'Core confidentiality, integrity & availability principles' },
        { name: 'Network Security', note: 'Traffic awareness, host hardening & safe connectivity' },
        { name: 'Vulnerability Assessment', note: 'Identifying misconfigurations and security edge cases' },
        { name: 'Security Fundamentals', note: 'Threat modeling, access hygiene & defensive practices' },
      ],
    },
    {
      id: 'development',
      category: 'Development',
      tagline: 'Functional full-stack interfaces, tooling & desktop automation',
      accent: 'purple',
      iconName: 'Code2',
      items: [
        { name: 'Python', note: 'Scripting, computer vision workflows & Tkinter desktop tools' },
        { name: 'Web Development', note: 'Responsive web apps, authentication flows & database integration' },
        { name: 'HTML, CSS and JavaScript', note: 'Semantic markup, modern styling & interactive frontends' },
      ],
    },
    {
      id: 'design',
      category: 'Design',
      tagline: 'Editorial typography, tactile interfaces & visual storytelling',
      accent: 'teal',
      iconName: 'Palette',
      items: [
        { name: 'UI/UX Design', note: 'User flows, wireframing & clarity-focused interfaces' },
        { name: 'Figma', note: 'Interactive prototypes, design systems & interface mockups' },
        { name: 'Graphic Design', note: 'Editorial layouts, visual hierarchy & brand compositions' },
        { name: 'Video Editing', note: 'Pacing, motion cuts & digital storytelling' },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'roadvision',
      number: 'PROJECT 01',
      slug: 'roadvision',
      shortTitle: 'ROADVISION',
      title: 'RoadVision – Smart ANPR Verification',
      category: 'AI / Computer Vision / Security',
      description:
        'An AI-based vehicle number plate verification system designed to detect manipulated, suspicious, and non-standard vehicle number plates.',
      image: './images/project-roadvision.jpg',
      imageAlt: 'RoadVision Smart ANPR Verification system mockup preview',
      isPlaceholderImage: true,
      technologies: ['Python', 'Computer Vision', 'OCR', 'Verification Dashboard', 'Web UI'],
      features: [
        'Vehicle and number plate detection.',
        'Optical character recognition.',
        'Suspicious plate identification.',
        'Number plate validation.',
        'Evidence reporting dashboard.',
      ],
      githubUrl: 'https://github.com/Harjitnarayan/RoadVision',
      liveUrl: null,
      accentColor: 'lime',
    },
    {
      id: 'studyhive',
      number: 'PROJECT 02',
      slug: 'studyhive',
      shortTitle: 'STUDYHIVE',
      title: 'StudyHive – Student Learning Platform',
      category: 'Full-Stack Web Platform',
      description:
        'A student-focused educational platform designed to make academic resources accessible and organized.',
      image: './images/project-studyhive.jpg',
      imageAlt: 'StudyHive Student Learning Platform interface mockup preview',
      isPlaceholderImage: true,
      technologies: ['HTML', 'CSS', 'JavaScript', 'Role Auth', 'Database Integration'],
      features: [
        'Student and teacher login.',
        'Semester-wise learning resources.',
        'Teacher document uploads.',
        'Student file viewing and downloading.',
        'Database integration.',
      ],
      githubUrl: 'https://github.com/Harjitnarayan/StudyHivee',
      liveUrl: null,
      accentColor: 'purple',
    },
    {
      id: 'stylenest-ai',
      number: 'PROJECT 03',
      slug: 'stylenest-ai',
      shortTitle: 'STYLENEST AI',
      title: 'StyleNest AI – Interior Design Platform',
      category: 'AI / 3D Canvas / Full-Stack',
      description:
        'AI-powered interior design platform. Upload a room photo, get AI-generated redesigned interiors, and customize your space in an interactive 3D canvas.',
      image: './images/project-stylenest.png',
      imageAlt: 'StyleNest AI interactive 3D interior design platform preview',
      isPlaceholderImage: true,
      technologies: [
        'React (Vite)',
        'Tailwind CSS',
        'React Three Fiber',
        'Node.js / Express',
        'Supabase',
        'Replicate & Gemini',
      ],
      features: [
        'Room photo upload and AI interior generation.',
        'Interactive Before/After comparison slider.',
        '3D canvas for furniture placement & colors.',
        'Saved designs dashboard with downloads.',
        'Supabase authentication (Email & Google OAuth).',
      ],
      githubUrl: 'https://github.com/Harjitnarayan/stylenest-ai',
      liveUrl: null,
      accentColor: 'teal',
    },
    {
      id: 'dinedash',
      number: 'PROJECT 04',
      slug: 'dinedash',
      shortTitle: 'DINEDASH',
      title: 'DineDash – Food Delivery Platform',
      category: 'Full-Stack Web Application',
      description:
        'A full-stack food delivery web app with a cinematic hero, seasonal menus, wallet payments, and a live admin dashboard.',
      image: './images/project-dinedash.png',
      imageAlt: 'DineDash full-stack food delivery and admin dashboard preview',
      isPlaceholderImage: true,
      technologies: [
        'HTML',
        'Tailwind CSS',
        'JavaScript',
        'GSAP',
        'Node.js / Express',
        'MySQL 8.0',
      ],
      features: [
        'Cinematic hero and animated seasonal menus.',
        'User accounts with integrated wallet payments.',
        'Shopping cart and live order tracking.',
        'Live admin dashboard with MySQL backend.',
        'Session-based authentication & order history.',
      ],
      githubUrl: 'https://github.com/Harjitnarayan/dinedash',
      liveUrl: null,
      accentColor: 'lime',
    },
  ] as ProjectItem[],

  designCategories: [
    'All',
    'UI/UX Concepts',
    'Website Interfaces',
    'Figma Prototypes',
    'Graphic Design',
    'Social Media Creatives',
    'Video Editing',
  ] as DesignCategory[],

  designs: [
    {
      id: 'design-1',
      title: 'Cyber Audit Console — Dark UI Concept',
      category: 'UI/UX Concepts',
      tool: 'Figma',
      summary: 'High-contrast telemetry dashboard exploration balancing alert legibility and clean spacing.',
      image: './images/design-collage.jpg',
      palette: ['#071D29', '#C4E83D', '#A88BFF'],
      aspect: 'tall',
      isPlaceholder: true,
    },
    {
      id: 'design-2',
      title: 'Editorial Developer Landing System',
      category: 'Website Interfaces',
      tool: 'Figma',
      summary: 'Asymmetric magazine-inspired web grid pairing oversized Syne headers with torn-paper dividers.',
      palette: ['#063B46', '#F7F6EF', '#C4E83D'],
      aspect: 'wide',
      isPlaceholder: true,
    },
    {
      id: 'design-3',
      title: 'StudyHive Mobile Flow Prototype',
      category: 'Figma Prototypes',
      tool: 'Figma',
      summary: 'Interactive semester navigation and quick document preview micro-interactions for mobile learners.',
      palette: ['#A88BFF', '#071D29', '#F7F6EF'],
      aspect: 'square',
      isPlaceholder: true,
    },
    {
      id: 'design-4',
      title: 'Zero-Trust Poster Series 01',
      category: 'Graphic Design',
      tool: 'Visual Design Studio',
      summary: 'Swiss-brutalist typographic poster experiment exploring network nodes and bold geometric contrast.',
      palette: ['#C4E83D', '#111111', '#063B46'],
      aspect: 'tall',
      isPlaceholder: true,
    },
    {
      id: 'design-5',
      title: 'Tech Club Event Carousel Pack',
      category: 'Social Media Creatives',
      tool: 'Figma',
      summary: 'Modular multi-slide announcement templates with cohesive color tokens and scannable typography.',
      palette: ['#063B46', '#A88BFF', '#F7F6EF'],
      aspect: 'square',
      isPlaceholder: true,
    },
    {
      id: 'design-6',
      title: 'Product Reel & Motion Cut Template',
      category: 'Video Editing',
      tool: 'Motion Edit',
      summary: 'Fast-paced UI reveal sequence synced to beat markers with kinetic typography overlays.',
      palette: ['#071D29', '#C4E83D', '#F7F6EF'],
      aspect: 'wide',
      isPlaceholder: true,
    },
  ] as DesignShowcaseItem[],

  education: [
    {
      id: 'btech-srm',
      degree: 'B.Tech – Computer Science / Cybersecurity',
      institution: 'SRM Institute of Science and Technology, Ramapuram',
      status: 'Currently in 3rd Year',
      period: '2024 – 2028 (Editable)',
      location: 'Chennai, India (Editable)',
      highlights: [
        'Specializing in Computer Science with a focus on Cybersecurity fundamentals and secure systems.',
        'Building practical projects spanning AI-based ANPR verification, web platforms, and desktop security tools.',
        'Combining technical coursework with hands-on UI/UX design, Figma prototyping, and digital media.',
      ],
    },
  ] as EducationEntry[],

  beyondCoding: [
    {
      id: 'bc-1',
      title: 'UI/UX Experimentation',
      description: 'Deconstructing everyday apps and sketching sharper layouts, micro-interactions, and accessible flows.',
      tag: 'FIGMA LABS',
      iconName: 'Layers',
    },
    {
      id: 'bc-2',
      title: 'Creative Design',
      description: 'Playing with editorial typography, tactile paper textures, posters, and cohesive visual systems.',
      tag: 'VISUAL CRAFT',
      iconName: 'Sparkles',
    },
    {
      id: 'bc-3',
      title: 'Video Editing',
      description: 'Crafting engaging cuts, rhythm-driven transitions, and clean visual storytelling.',
      tag: 'MOTION & STORY',
      iconName: 'Film',
    },
    {
      id: 'bc-4',
      title: 'Exploring New Technologies',
      description: 'Tracking emerging security tools, AI workflows, and modern frontend capabilities.',
      tag: 'TECH RADAR',
      iconName: 'Cpu',
    },
    {
      id: 'bc-5',
      title: 'Learning & Personal Projects',
      description: 'Turning curiosity into working prototypes—from AI vision systems to full-stack web apps.',
      tag: 'BUILD LOG',
      iconName: 'Compass',
    },
  ] as BeyondCodingItem[],

  contact: {
    heading: "LET'S BUILD SOMETHING GREAT.",
    description:
      "Have an interesting idea, collaboration, or opportunity? I'd love to connect and create something meaningful.",
    /**
     * Configure your real contact links below.
     * Keep `isPlaceholder: true` until you replace the placeholder value.
     */
    socials: [
      {
        id: 'email',
        label: 'Email',
        value: 'harjitnarayan2007@gmail.com',
        href: 'mailto:harjitnarayan2007@gmail.com' as string | null,
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/m-s-harjit-narayan-74389a32b',
        href: 'https://www.linkedin.com/in/m-s-harjit-narayan-74389a32b/' as string | null,
        isPlaceholder: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/Harjitnarayan',
        href: 'https://github.com/Harjitnarayan' as string | null,
        isPlaceholder: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        value: '@your.handle (Placeholder)',
        href: null as string | null,
        isPlaceholder: true,
      },
    ],
    formEndpoint:
      'https://script.google.com/macros/s/AKfycbziokLsREDca_t3DxftWZG6IfRArfsw_4728ISCLOnYfnJR8srxhMewTK1gTfGG_cBBRA/exec' as
        | string
        | null,
  },
};
