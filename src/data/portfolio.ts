import {
  FaBrain,
  FaBullseye,
  FaCode,
  FaCodeBranch,
  FaCompass,
  FaCss3Alt,
  FaCube,
  FaDatabase,
  FaGamepad,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaPuzzlePiece,
  FaRobot,
} from 'react-icons/fa'
import {
  SiCplusplus,
  SiExpress,
  SiGithub,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPython,
  SiReact,
  SiTypescript,
  SiUnrealengine,
} from 'react-icons/si'
import type {
  AboutHighlight,
  Education,
  ExperienceEntry,
  NavigationItem,
  Profile,
  RoadmapItem,
  SkillGroup,
  SocialLink,
} from '../types/portfolio'

export const profile: Profile = {
  name: 'Ary Rahul Kuchekar',
  role: 'AI & Data Science Student / Aspiring Game Developer',
  summary:
    'I’m an early-career developer and AI & Data Science student interested in game development, software, and AI-powered applications.',
  email: 'arymania4@gmail.com',
}

export const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Ary47213',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ary-k-316a22314/',
    icon: FaLinkedin,
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    icon: FaCode,
    skills: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'Python', icon: SiPython },
    ],
  },
  {
    category: 'Game development',
    icon: FaGamepad,
    skills: [{ name: 'Unreal Engine 5', icon: SiUnrealengine, detail: 'Basics' }],
  },
  {
    category: 'Frontend',
    icon: FaCode,
    skills: [
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React', icon: SiReact },
    ],
  },
  {
    category: 'Backend',
    icon: FaCodeBranch,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'REST APIs', icon: SiOpenapiinitiative },
    ],
  },
  {
    category: 'Database',
    icon: FaDatabase,
    skills: [{ name: 'MongoDB', icon: SiMongodb }],
  },
  {
    category: 'Other',
    icon: FaBrain,
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'AI integration', icon: FaRobot },
      { name: 'Problem solving', icon: FaPuzzlePiece },
    ],
  },
]

export const roadmapItems: RoadmapItem[] = [
  {
    title: 'Gameplay foundations',
    description:
      'Deepen my understanding of game loops, input, and responsive player mechanics.',
    status: 'Exploring',
    icon: FaGamepad,
    topics: ['Gameplay programming', 'Prototyping'],
  },
  {
    title: 'AI in interactive worlds',
    description:
      'Explore how simple AI behaviors can make game characters and worlds feel more reactive.',
    status: 'Planned',
    icon: FaBrain,
    topics: ['Game AI', 'Behavior'],
  },
  {
    title: '3D mechanics & physics',
    description:
      'Build small experiments to learn about movement, collision, and satisfying game feedback.',
    status: 'Planned',
    icon: FaCube,
    topics: ['Unreal Engine 5', 'Game physics'],
  },
]

export const education: Education = {
  degree: 'B.Tech in Artificial Intelligence and Data Science',
  institution: 'Parul University',
  expectedGraduation: '2028',
}

export const experienceEntries: ExperienceEntry[] = [
  {
    role: 'Student',
    status: 'Current',
  },
]

export const aboutHighlights: AboutHighlight[] = [
  {
    label: 'Development journey',
    title: 'Learning by building',
    description:
      'I’m building my development foundations step by step, growing from programming fundamentals toward full-stack and interactive application development.',
    icon: FaCompass,
  },
  {
    label: 'Current status',
    title: 'Student',
    description:
      'I’m studying Artificial Intelligence and Data Science while continuing to grow my software and game development skills.',
    icon: FaGraduationCap,
  },
  {
    label: 'Area of interest',
    title: 'AI-powered applications',
    description:
      'I’m interested in how AI can make applications more useful, adaptive, and interactive.',
    icon: FaRobot,
  },
  {
    label: 'Career goals',
    title: 'Building toward full-stack and games',
    description:
      'My goal is to grow as a full-stack and game developer, creating interactive experiences with thoughtful AI integration.',
    icon: FaBullseye,
  },
]

export const interests = [
  'Gameplay programming',
  '3D game development',
  'AI-powered games',
  'Unreal Engine',
  'Game physics',
  'Interactive experiences',
]
