import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'AssetFlow – Inventory Management System',
    category: 'fullstack',
    year: '2025',
    slug: 'assetflow-inventory',
    coverImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description: 'A full-stack inventory management system for 500+ users with React.js frontend, Node.js/Express REST APIs, and SQLite backend. Features Role-Based Access Control (RBAC), session authentication, and automated SMTP approval workflows. Deployed to cloud infrastructure.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'REST APIs', 'RBAC'],
    liveUrl: 'https://assetflow-app.onrender.com',
    githubUrl: 'https://github.com/sahil8303',
    location: 'Personal Project',
    images: [
      {
        id: '1-1',
        src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Inventory Dashboard',
        aspectRatio: 'landscape'
      },
      {
        id: '1-2',
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Asset Management Interface',
        aspectRatio: 'landscape'
      },
      {
        id: '1-3',
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Analytics Dashboard',
        aspectRatio: 'landscape'
      }
    ]
  },
  {
    id: '2',
    title: 'Game Leaderboard & Player Stats Service',
    category: 'backend',
    year: '2025',
    slug: 'game-leaderboard',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description: 'A scalable Java Spring Boot backend service for real-time player leaderboards, stat tracking, and score submission. Architected to handle concurrent player sessions with low-latency REST APIs, optimized MySQL queries for high read throughput, and containerized with Docker.',
    techStack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Docker', 'RBAC'],
    liveUrl: '#',
    githubUrl: 'https://github.com/sahil8303',
    location: 'Personal Project',
    images: [
      {
        id: '2-1',
        src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Game Leaderboard',
        aspectRatio: 'landscape'
      },
      {
        id: '2-2',
        src: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Player Stats',
        aspectRatio: 'landscape'
      },
      {
        id: '2-3',
        src: 'https://images.unsplash.com/photo-1556438064-2d7646166914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Backend Architecture',
        aspectRatio: 'landscape'
      }
    ]
  },
  {
    id: '3',
    title: 'Retail Bill System – Billing & Invoice Backend',
    category: 'backend',
    year: '2025',
    slug: 'retail-bill-system',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description: 'Developed RESTful backend services for billing, inventory, and invoice management using Spring Boot and MySQL, applying clean OOP design and transactional data integrity patterns. Implemented JWT-based authentication and role-based authorization to support secure, scalable access for admin and operator workflows. Integrated AWS S3 for invoice artifact storage and structured the codebase following production-grade engineering practices for maintainability and future extensibility.',
    techStack: ['Java', 'Spring Boot', 'MySQL', 'JWT', 'AWS S3', 'REST APIs', 'RBAC'],
    githubUrl: 'https://github.com/sahil8303/Retail-bill-System',
    location: 'Personal Project',
    images: [
      {
        id: '3-1',
        src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Retail Billing Dashboard',
        aspectRatio: 'landscape'
      },
      {
        id: '3-2',
        src: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Invoice Management',
        aspectRatio: 'landscape'
      },
      {
        id: '3-3',
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Inventory Overview',
        aspectRatio: 'landscape'
      }
    ]
  },
  {
    id: '4',
    title: 'Netflix GPT – AI-Powered Movie Recommendations',
    category: 'frontend',
    year: '2025',
    slug: 'netflix-gpt',
    coverImage: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description: 'A Netflix-inspired streaming UI clone with an integrated GPT-powered movie recommendation engine. Built with React.js and Redux Toolkit for state management, Firebase for authentication, and TMDB API for real-time movie data. Features multi-language support, dynamic search powered by OpenAI, and a fully responsive Tailwind CSS interface.',
    techStack: ['React.js', 'Redux Toolkit', 'Firebase', 'OpenAI API', 'TMDB API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/sahil8303/Netflix-Gpt-Project',
    location: 'Personal Project',
    images: [
      {
        id: '4-1',
        src: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Netflix GPT Homepage',
        aspectRatio: 'landscape'
      },
      {
        id: '4-2',
        src: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'Movie Browser',
        aspectRatio: 'landscape'
      },
      {
        id: '4-3',
        src: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        alt: 'GPT Search Interface',
        aspectRatio: 'landscape'
      }
    ]
  }
];


// Helper function to get project by slug
export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug);
};

// Helper function to get projects by category
export const getProjectsByCategory = (category: string): Project[] => {
  if (category === 'all') return projects;
  return projects.filter(project => project.category === category);
};

// Helper function to get featured projects (first 4)
export const getFeaturedProjects = (): Project[] => {
  return projects.slice(0, 4);
};

// Helper function to get next/previous project
export const getAdjacentProjects = (currentSlug: string): { prev: Project | null; next: Project | null } => {
  const currentIndex = projects.findIndex(p => p.slug === currentSlug);
  
  return {
    prev: currentIndex > 0 ? projects[currentIndex - 1] : null,
    next: currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null
  };
};
