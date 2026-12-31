export const PROJECT_CATEGORIES = [
  { id: 'quickview', label: 'QuickView Projects' },
  { id: 'javascript', label: 'JavaScript Projects' },
  { id: 'react', label: 'React Projects' },
  { id: 'fullstack', label: 'Full Stack Projects' },
];

export const PROJECTS = [
  // React Projects (6)
  {
    id: 'khalo-restaurant',
    title: 'Khalo Restaurant',
    category: 'react',
    categoryLabel: 'React & Tailwind CSS',
    image: 'assets/projects/khalo-Restaurant.jpg',
    description:
      'A responsive restaurant web application featuring interactive menu categories, dish highlights, table reservation UI, and smooth mobile navigation.',
    tech: ['React', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 'ai-study-buddy',
    title: 'AI Study Buddy',
    category: 'react',
    categoryLabel: 'React & AI Integration',
    image: 'assets/projects/ai-study-buddy.jpg',
    description:
      'An interactive study assistant interface built with React for organizing study notes, quick Q&A prompts, and focused learning sessions.',
    tech: ['React', 'REST API', 'Tailwind CSS'],
  },
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    category: 'react',
    categoryLabel: 'React & Context API',
    image: 'assets/projects/employee-management-sysyem.jpg',
    description:
      'A React dashboard for managing employee records, role assignments, task tracking, and department filtering with clean state management.',
    tech: ['React', 'Context API', 'Dashboard UI'],
  },
  {
    id: 'movora-streaming-platform',
    title: 'Movora Streaming Platform',
    category: 'react',
    categoryLabel: 'React & REST API',
    image: 'assets/projects/movora-stearming plateform.jpg',
    description:
      'A modern movie and series streaming interface featuring category carousels, search filtering, detail modals, and responsive dark UI.',
    tech: ['React', 'REST API', 'Tailwind CSS'],
  },
  {
    id: 'pixelfind',
    title: 'PixelFind',
    category: 'react',
    categoryLabel: 'React & Tailwind CSS',
    image: 'assets/projects/pixel-find.jpg',
    description:
      'A fast visual search and image discovery web app built with React, featuring masonry grids, instant keyword filtering, and clean previews.',
    tech: ['React', 'REST API', 'Responsive UI'],
  },
  // JavaScript Projects (2)
  {
    id: 'global-tech-solution',
    title: 'Global Tech Solution',
    category: 'javascript',
    categoryLabel: 'HTML, CSS & JavaScript',
    image: 'assets/projects/global-tech-solution.jpg',
    description:
      'A corporate IT and software agency website built with HTML5, CSS3, and JavaScript, featuring service sections, clean grid layouts, and responsive design.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'fitness-gym',
    title: 'Fitness Gym',
    category: 'javascript',
    categoryLabel: 'HTML, CSS & JavaScript',
    image: 'assets/projects/fitness-gym.jpg',
    description:
      'A responsive gym and fitness website built with HTML5, CSS3, and JavaScript, featuring workout programs, membership plans, and interactive sections.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
  },

  // Full Stack Projects (3)
  {
    id: 'task-team-workspace-app',
    title: 'Task & Team Workspace App',
    category: 'fullstack',
    categoryLabel: 'MERN Stack & JWT',
    comingSoon: true,
    description:
      'A full-stack project management board with JWT authentication, role-based access, and live task status updates.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
  },
  {
    id: 'full-stack-ecommerce-platform',
    title: 'Full Stack E-Commerce Platform',
    category: 'fullstack',
    categoryLabel: 'MERN Stack',
    comingSoon: true,
    description:
      'An end-to-end online store featuring persistent cart state, checkout flow, order tracking, and an admin product panel.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    id: 'real-time-chat-application',
    title: 'Real-Time Chat Application',
    category: 'fullstack',
    categoryLabel: 'MERN & Socket.io',
    comingSoon: true,
    description:
      'An instant messaging platform with private chat rooms, live typing indicators, online presence, and message history.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io'],
  },
];
