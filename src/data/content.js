/**
 * All portfolio content lives here.
 * Update text, links and lists in this file — the components only render it.
 */
import {
  SiNodedotjs, SiExpress, SiSocketdotio, SiNestjs,
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiAntdesign, SiVite,
  SiMongodb, SiPostgresql, SiSqlite,
  SiPostman, SiGit, SiGithub, SiClaude,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'
import { FaLinkedinIn } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'

export const profile = {
  name: 'Vishva Patel',
  firstName: 'Vishva',
  title: 'MERN Stack Developer',
  titles: ['MERN Stack Developer', 'Full-Stack Developer'],
  company: 'Kira Intrilogy',
  email: 'vishvapatel0706@gmail.com',
  intro:
    'I build modern web applications that stay scalable underneath and feel simple on top, from thoughtful interfaces to the APIs and data that power them.',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Vishva76', handle: 'Vishva76', icon: SiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vishva-patel-94a58436a/', handle: 'Vishva Patel', icon: FaLinkedinIn },
  { label: 'Email', href: `mailto:${profile.email}`, handle: profile.email, icon: FiMail },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Tech' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  lead:
    "I'm Vishva, a MERN stack developer at Kira Intrilogy. I work on the whole product, from how the data is modelled to how a button feels when you tap it.",
  paragraphs: [
    "At Kira Intrilogy I contribute to real products that people rely on every day: an ERP that runs business workflows and HR, an e-commerce store for industrial pumps, a skincare shop and an event platform with QR-based entry. Working on very different products has taught me to see the whole picture. I think about how an API should be shaped so the frontend stays clean, how a schema should be designed so new features fit in later, and how an interface should behave on a small phone screen.",
    'I enjoy both sides of the stack. On the frontend I build reusable, responsive interfaces with React, Next.js and TypeScript. On the backend I write REST APIs with Node.js and Express, add real-time features with Socket.IO, and work with MongoDB and PostgreSQL.',
    "I'm currently pursuing my MCA alongside work, and I make a habit of learning the tools that make me a better engineer, not only a faster one.",
  ],
  highlights: [
    { title: 'Interfaces', text: 'Responsive, reusable React components with attention to detail.', tags: ['React.js', 'Next.js', 'Tailwind CSS'], color: '#cdbdff' },
    { title: 'APIs & Backend', text: 'REST APIs with Node.js and Express, plus real-time features.', tags: ['Node.js', 'Express.js', 'Socket.IO'], color: '#ffc8a8' },
    { title: 'Data', text: 'Schema design and integration with MongoDB and PostgreSQL.', tags: ['MongoDB', 'PostgreSQL'], color: '#bfe6d3' },
    { title: 'Whole Product', text: 'Comfortable owning a feature from database to UI.', tags: ['Database → API → UI'], color: '#ffe5a0' },
  ],
}

/** `color` is the brand tint used on hover. */
export const skillGroups = [
  {
    title: 'Frontend',
    blurb: 'Interfaces that are fast, responsive and pleasant to use.',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61dafb' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Ant Design', icon: SiAntdesign, color: '#1677ff' },
      { name: 'Vite', icon: SiVite, color: '#a78bfa' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'APIs and services that the frontend can depend on.',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e' },
      { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
      { name: 'NestJS', icon: SiNestjs, color: '#e0234e' },
      { name: 'Socket.IO', icon: SiSocketdotio, color: '#ffffff' },
    ],
  },
  {
    title: 'Database',
    blurb: 'Modelling and querying the data behind the product.',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169e1' },
      { name: 'SQLite', icon: SiSqlite, color: '#4fb3e8' },
    ],
  },
  {
    title: 'Mobile',
    blurb: 'Cross-platform apps from a shared React mindset.',
    skills: [{ name: 'React Native', icon: SiReact, color: '#61dafb' }],
  },
  {
    title: 'API & Testing',
    blurb: 'Designing endpoints and verifying they behave.',
    skills: [
      { name: 'REST APIs', icon: TbApi, color: '#f5a3bd' },
      { name: 'Postman', icon: SiPostman, color: '#ff6c37' },
    ],
  },
  {
    title: 'Tools & Platforms',
    blurb: 'The everyday toolkit.',
    skills: [
      { name: 'Git', icon: SiGit, color: '#f05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
      { name: 'VS Code', icon: VscVscode, color: '#3ea6f0' },
      { name: 'Claude AI', icon: SiClaude, color: '#d97757' },
    ],
  },
]

export const experience = [
  {
    company: 'Kira Intrilogy',
    role: 'MERN Stack Developer',
    // how the role grew at Kira, shown on the journey timeline
    path: ['Intern', 'MERN Stack Developer'],
    duration: 'About 1–2 years',
    current: true,
    summary:
      'Building and maintaining full-stack business applications as part of the Kira Intrilogy product team.',
    points: [
      'Develop and maintain full-stack web applications used in real-world business settings.',
      'Build backend APIs and integrate them with frontend interfaces.',
      'Work day-to-day with React.js, Node.js and Express.js.',
      'Handle database integration and management.',
      'Create reusable components and responsive interfaces.',
      'Collaborate with the team on product development and ongoing improvements.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'Databases'],
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'JG University',
    url: 'https://jguni.edu.in/',
    status: 'Currently Pursuing',
    current: true,
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Saurashtra University',
    url: 'https://sauuni.ac.in/',
    status: 'Completed',
    current: false,
  },
]

/**
 * Projects I have contributed to professionally at Kira.
 * - `url`: add only when a public link exists (the "Visit live site" link shows only then).
 * - `logo`: files live in /public/logos.
 *     kind 'wordmark' = full logo image, kind 'icon' = small mark shown next to the name,
 *     null = typographic mark until a logo is added.
 * - `accent`: brand colour used for small highlights and the 3D tile.
 */
export const projects = [
  {
    name: 'OEMup',
    category: 'ERP / Business Management',
    url: 'https://www.oemup.app/',
    description:
      'A business application for enterprise workflows, bringing task management and HRMS functionality together in one place.',
    tags: ['ERP', 'Workflows', 'Task Management', 'HRMS'],
    logo: { kind: 'wordmark', src: '/logos/oemup.png', width: 360, height: 96 },
    accent: '#2b7fd4',
  },
  {
    name: 'Alfa Connect',
    category: 'Industrial E-commerce',
    url: 'https://store.alfapumps.com/',
    description: 'An e-commerce platform for industrial pumps and related products.',
    tags: ['E-commerce', 'Product Catalogue', 'Industrial'],
    logo: { kind: 'icon', src: '/logos/alfa-connect.svg', width: 256, height: 256 },
    accent: '#f17829',
  },
  {
    name: 'Koheva',
    category: 'Beauty & Skincare E-commerce',
    url: 'https://koheva.com/',
    description: 'An online beauty and skincare shopping platform.',
    tags: ['E-commerce', 'Beauty', 'Skincare'],
    logo: { kind: 'wordmark', src: '/logos/koheva.svg', width: 1600, height: 361 },
    accent: '#a8724f',
  },
  {
    name: 'NightZero',
    category: 'Events & Digital Ticketing',
    url: null,
    description:
      'An event management platform with digital passes and QR-based check-in and check-out.',
    tags: ['Events', 'Digital Passes', 'QR Check-in/out'],
    logo: null,
    accent: '#6d3fd6',
  },
]
