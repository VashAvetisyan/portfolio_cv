import tmHubImg from './assets/projects/tm-hub.png'
import tmHubSiteImg from './assets/projects/tmhub-site.png'
import lilxImg from './assets/projects/lilx.png'
import shopAppImg from './assets/projects/shop-app.png'
import busyBeeImg from './assets/projects/busy-bee.png'
import todoListImg from './assets/projects/todo-list.png'
import mediaAdImg from './assets/projects/media-ad.png'


export const NAME = 'Vashington Avetisyan'
export const ROLE = 'Frontend Developer'
export const LOCATION = 'Yerevan, Armenia'
export const PHONE = '+374 44 549 574'
export const EMAIL = 'avetisyanvashington@gmail.com'
export const INITIALS = NAME.split(' ')
  .map((part) => part[0])
  .join('.')
  .concat('.')

export interface NavLink {
  label: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  githubUrl?: string
  liveUrl: string
  thumbnail?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'tm-hub',
    title: 'CRM TM Hub',
    description: 'An order and task management dashboard for tracking orders, statuses, and team progress in real time.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'TanStack React Query', 'Zustand'],
    liveUrl: 'https://crm.tmhub.am/dashboard',
    thumbnail: tmHubImg,
  },
  {
    id: 'tm-hub-site',
    title: 'TM Hub',
    description:
      'The multilingual marketing website for TM Hub, a business management platform for orders, warehouse, finances and staff, with industry solutions, product showcase and blog.',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Server Components'],
    liveUrl: 'https://tmhub.am/hy',
    thumbnail: tmHubSiteImg,
  },
  {
    id: 'lilx',
    title: 'LilX',
    description:
      'A restaurant ordering system with separate apps for customer kiosks, cashier POS, kitchen order board, queue display, ad screens and an admin panel.',
    tags: ['React 19', 'TypeScript', 'Next.js 15', 'Vite', 'Tailwind CSS v4', 'Zustand', 'TanStack Query', 'WebSocket', 'Turborepo'],
    liveUrl: 'https://lilx.tmhub.am',
    thumbnail: lilxImg,
  },
  {
    id: 'mediad',
    title: 'MediAd',
    description:
      'MediaAD is an online advertising marketplace that connects advertisers with media owners, making it easy to discover, compare, and book ad placements in one place.',
    tags: ['React 19', 'TypeScript', 'Next.js 15', 'Vite', 'Tailwind CSS v4', 'Zustand', 'TanStack Query', 'WebSocket', 'Turborepo'],
    liveUrl: 'https://mediad-frontend.vercel.app',
    thumbnail: mediaAdImg,
  },
  {
    id: 'shop-app',
    title: 'Shop App.',
    description: 'A responsive e-commerce storefront with product browsing, category filters, and cart functionality.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Zustand', 'Tailwind CSS', 'React Hook Form', 'React Toastify'],
    githubUrl: 'https://github.com/VashAvetisyan/shop-app',
    liveUrl: 'https://shop-app-one-umber.vercel.app/',
    thumbnail: shopAppImg,
  },
  {
    id: 'busy-bee',
    title: 'Busy Bee',
    description: 'A social media feed app for posting updates, following others, and discovering trending topics.',
    tags: ['React.js', 'TypeScript', 'Redux', 'Tailwind CSS', 'Firebase'],
    githubUrl: 'https://github.com/VashAvetisyan/social-media-app',
    liveUrl: 'https://social-media-app-umber-theta.vercel.app/',
    thumbnail: busyBeeImg,
  },
  {
    id: 'todo-list',
    title: 'To-Do List',
    description: 'A simple, clean task manager for creating and tracking to-dos.',
    tags: ['React.js'],
    githubUrl: 'https://github.com/VashAvetisyan/ToDoLIst',
    liveUrl: 'https://to-do-list-eight-inky.vercel.app/',
    thumbnail: todoListImg,
  },
]

export interface SkillGroup {
  label: string
  skills: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages & Markup',
    skills: ['HTML5', 'CSS3', 'SASS'],
  },
  {
    label: 'Frameworks & Libraries',
    skills: ['React.js', 'Redux', 'Zustand', 'Next.js', 'Bootstrap 4/5', 'Tailwind CSS'],
  },
  {
    label: 'Programming',
    skills: ['JavaScript (ES5, ES6)'],
  },
  {
    label: 'Tools & Workflow',
    skills: ['Git', 'GitHub', 'RESTful APIs', 'Bitrix24', 'Notion'],
  },
  {
    label: 'Other',
    skills: ['Responsive Web Design', 'Single Page Applications (SPA)', 'Cross-Browser Compatibility'],
  },
]

export interface TimelineItem {
  title: string
  place: string
  period: string
  description: string
}

export const EXPERIENCE: TimelineItem[] = [
  {
    title: 'vMix Specialist',
    place: 'FastTV · Yerevan, Armenia',
    period: 'Jan 2024 — Present',
    description: 'Providing replays and various graphics during live sports broadcasts and programs.',
  },
  {
    title: 'Front-End Developer',
    place: 'Mach Technologies · Yerevan, Armenia',
    period: 'Sep 2022 — May 2023',
    description:
      'Developed and maintained responsive, cross-browser front-end interfaces for company websites and internal business automation tools, working closely with back-end developers and coordinating tasks via Bitrix24 and Notion.',
  },
]

export const EDUCATION: TimelineItem[] = [
  {
    title: 'Cyber Security',
    place: 'Yerevan State University (YSU) · Yerevan, Armenia',
    period: 'Sep 2022 — Present',
    description: 'Faculty of Informatics and Applied Mathematics. Relevant coursework: Informatics and Applied Mathematics.',
  },
  {
    title: 'Front-End Development (React.js)',
    place: 'BitSchool · Yerevan, Armenia',
    period: 'Dec 2020 — May 2021',
    description:
      'Built dynamic, interactive React single-page applications compliant with modern web standards, and worked with RESTful APIs to connect front-end interfaces to backend services.',
  },
]

export interface Language {
  language: string
  level: string
}

export const LANGUAGES: Language[] = [
  { language: 'Armenian', level: 'Native' },
  { language: 'English', level: 'Professional Working Proficiency' },
]

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/vashington-avetisyan-989519211/',
  github: 'https://github.com/VashAvetisyan',
  email: `mailto:${EMAIL}`,
}

export const RESUME_URL = '/resume.pdf'
