export interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  github?: string
  demo?: string
  featured: boolean
  contributor?: boolean // true if you were a contributor, not the main author
}

export const projects: Project[] = [
  {
    id: 13,
    title: 'Repairbot',
    description:
      'Turns Discord bug reports into pull requests. Independent agents review each fix and send it back for revisions until review and CI pass.',
    technologies: ['Python', 'Codex', 'Claude Code', 'GitHub'],
    github: 'https://github.com/Bryan-Kuang/Repairbot',
    featured: true,
  },
  {
    id: 1,
    title: 'LuminaLink',
    description:
      'Generates audio descriptions for films by tracking characters and describing scene changes for visually impaired viewers.',
    technologies: ['Python', 'Computer Vision', 'Audio Description'],
    github: 'https://github.com/Bryan-Kuang/LuminaLink',
    featured: false,
  },
  {
    id: 2,
    title: 'AiSchedule',
    description:
      'AI-driven calendar web app that generates structured schedules from natural language goals and priorities. Users describe their week and the AI produces an actionable, time-blocked plan.',
    technologies: ['TypeScript', 'React', 'AI', 'Calendar API'],
    github: 'https://github.com/Bryan-Kuang/AiSchedule',
    featured: false,
  },
  {
    id: 3,
    title: 'PlanForge',
    description:
      'Turns a goal into a project plan with GPT. Tasks live in a local SQLite database and can be edited on a Kanban board or Gantt chart.',
    technologies: [
      'Electron 28',
      'React 18',
      'TypeScript',
      'SQLite',
      'OpenAI API',
      'Tailwind CSS',
    ],
    github: 'https://github.com/Bryan-Kuang/PlanForge',
    featured: true,
  },
  {
    id: 4,
    title: 'FM-Hachimi – Discord Music Bot',
    description:
      'Feature-rich Discord music bot supporting URL playback and keyword search. Users can queue songs, control playback, and stream audio directly in voice channels.',
    technologies: ['JavaScript', 'Discord.js', 'YouTube API', 'Node.js'],
    github: 'https://github.com/Bryan-Kuang/FM-Hachimi',
    featured: false,
  },
  {
    id: 5,
    title: 'Resume-Job-Comparer',
    description:
      'ML-powered tool that analyzes the semantic match between a resume and a job posting. Uses NLP techniques to score compatibility and highlight skill gaps, helping job seekers optimize their applications.',
    technologies: ['Python', 'ML', 'NLP', 'scikit-learn'],
    github: 'https://github.com/Bryan-Kuang/Resume-Job-Comparer',
    featured: false,
  },
  {
    id: 6,
    github: 'https://github.com/Bryan-Kuang/RelicHub',
    title: 'RelicHub – E-commerce Admin Platform',
    description:
      'A bilingual product dashboard with authenticated editing, search and filtering. Built with Next.js and PostgreSQL.',
    technologies: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'NextAuth.js',
    ],
    featured: false,
  },
  {
    id: 7,
    title: 'Advanced C System Programming',
    description:
      'Developed Linux-based concurrent systems using POSIX APIs. Designed a multi-threaded image processor using pthreads and shared memory, achieving a 3.2× performance speedup. Built a process-based TSP solver using fork/exec and pipe-based IPC.',
    technologies: ['C', 'POSIX API', 'Pthreads', 'IPC', 'GDB', 'Valgrind'],
    featured: false,
  },
  {
    id: 8,
    title: 'Cereblex',
    description:
      'AI-powered learning platform that analyzes course materials and generates personalized study aids for students. Contributed frontend development, building interactive review and comprehension features.',
    technologies: ['React', 'TypeScript', 'AI'],
    github: 'https://github.com/Bryan-Kuang/Cereblex',
    featured: false,
    contributor: true,
  },
  {
    id: 9,
    title: 'OneShot – AI Video Editor',
    description:
      'Web-based video editing platform that uses AI to generate image and video assets on demand. Contributed frontend development, building the asset generation interface and timeline editor.',
    technologies: ['JavaScript', 'React', 'AI', 'Video Editing'],
    github: 'https://github.com/Bryan-Kuang/OneShot',
    featured: false,
    contributor: true,
  },
  {
    id: 10,
    title: 'Sky130 MAC',
    description:
      'An 8-bit multiply–accumulate unit for Tiny Tapeout. I wrote the Verilog, automated verification and ran synthesis and layout with OpenLane.',
    technologies: ['Verilog', 'OpenLane', 'Sky130', 'ASIC Design', 'CI/CD'],
    github: 'https://github.com/Bryan-Kuang/ECE298A-sky130',
    featured: true,
  },
  {
    id: 11,
    title: 'Autonomous Sumo Robot – RoboWars 2025',
    description:
      'Designed and built a competitive autonomous robot. Led mechanical chassis design in Fusion 360 and programmed autonomous behaviors in C/C++, including edge detection, opponent tracking, and push strategies. Integrated IR sensors, ultrasonic sensors, and an IMU for real-time obstacle detection.',
    technologies: ['C/C++', 'Arduino', 'Fusion 360', 'Sensors', 'IMU'],
    featured: false,
  },
  {
    id: 12,
    title: 'STM32 Microcontroller Projects',
    description:
      'Developed embedded systems demonstrating proficiency in STM32 microcontrollers. Built a UART/DMA-based LED controller using FreeRTOS task scheduling. Created an I2C-based environmental sensor dashboard and a PWM-controlled smart box with OLED interface.',
    technologies: ['STM32', 'C', 'FreeRTOS', 'UART/DMA', 'I2C', 'OLED'],
    featured: false,
  },
]
