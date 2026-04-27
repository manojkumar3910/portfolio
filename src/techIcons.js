import {
  SiJavascript, SiPython, SiHtml5, SiCss, SiReact, SiNextdotjs,
  SiNodedotjs, SiSpringboot, SiFlask, SiBootstrap,
  SiMongodb, SiPostgresql, SiMysql,
  SiDocker, SiGit, SiGithub,
  SiPandas, SiOpencv, SiOpenjdk, SiYolo,
} from 'react-icons/si'
import { FiCloud, FiBarChart2, FiDatabase } from 'react-icons/fi'

export const TECH_ICONS = {
  // Languages
  'Java':          { icon: SiOpenjdk,     color: '#f89820' },
  'Python':        { icon: SiPython,      color: '#3776ab' },
  'JavaScript':    { icon: SiJavascript,  color: '#f7df1e' },
  'SQL':           { icon: FiDatabase,    color: '#4479a1' },
  'HTML':          { icon: SiHtml5,       color: '#e34f26' },
  'CSS':           { icon: SiCss,         color: '#1572b6' },

  // Frameworks
  'Spring Boot':   { icon: SiSpringboot,  color: '#6db33f' },
  'React.js':      { icon: SiReact,       color: '#61dafb' },
  'Next.js':       { icon: SiNextdotjs,   color: '#ffffff' },
  'Node.js':       { icon: SiNodedotjs,   color: '#339933' },
  'Flask':         { icon: SiFlask,       color: '#ffffff' },
  'Bootstrap':     { icon: SiBootstrap,   color: '#7952b3' },

  // Databases
  'MongoDB':        { icon: SiMongodb,    color: '#47a248' },
  'MongoDB Atlas':  { icon: SiMongodb,    color: '#47a248' },
  'PostgreSQL':     { icon: SiPostgresql, color: '#4169e1' },
  'MySQL':          { icon: SiMysql,      color: '#4479a1' },
  'PostgreSQL/MySQL': { icon: SiPostgresql, color: '#4169e1' },

  // DevOps / Cloud
  'AWS':           { icon: FiCloud,       color: '#ff9900' },
  'Docker':        { icon: SiDocker,      color: '#2496ed' },
  'Git':           { icon: SiGit,         color: '#f05032' },
  'GitHub':        { icon: SiGithub,      color: '#ffffff' },

  // Data & BI
  'Tableau':       { icon: FiBarChart2,   color: '#e97627' },
  'Power BI':      { icon: FiBarChart2,   color: '#f2c811' },
  'Microsoft Power BI': { icon: FiBarChart2, color: '#f2c811' },
  'Pandas':        { icon: SiPandas,      color: '#150458' },

  // AI / CV
  'YOLO':          { icon: SiYolo,        color: '#ff0080' },
  'OpenCV':        { icon: SiOpencv,      color: '#5c3ee8' },

  // Misc
  'HTML/CSS':      { icon: SiHtml5,       color: '#e34f26' },
  'localStorage':  { icon: FiDatabase,    color: '#a78bfa' },
  'JWT':           { icon: FiDatabase,    color: '#d63aff' },
  'Spring Security': { icon: SiSpringboot, color: '#6db33f' },
  'DevOps basics': { icon: FiCloud,       color: '#94a3b8' },
}

export function getTechIcon(name) {
  return TECH_ICONS[name] ?? null
}
