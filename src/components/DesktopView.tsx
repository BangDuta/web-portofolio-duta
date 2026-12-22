import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from './ScrollFloat';
import DomeGallery from './DomeGallery';

gsap.registerPlugin(ScrollTrigger);
const FigmaIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 0H9.5C4.25 0 0 4.25 0 9.5C0 14.75 4.25 19 9.5 19H19V0Z" fill="#F24E1E" />
    <path d="M38 9.5C38 4.25 33.75 0 28.5 0H19V19H28.5C33.75 19 38 14.75 38 9.5Z" fill="#FF7262" />
    <path d="M19 19H9.5C4.25 19 0 23.25 0 28.5C0 33.75 4.25 38 9.5 38H19V19Z" fill="#A259FF" />
    <path d="M38 28.5C38 23.25 33.75 19 28.5 19H19V38H28.5C33.75 38 38 33.75 38 28.5Z" fill="#1ABC9C" />
    <path d="M9.5 38C4.25 38 0 42.25 0 47.5C0 52.75 4.25 57 9.5 57C14.75 57 19 52.75 19 47.5V38H9.5Z" fill="#0ACF83" />
  </svg>
);

const FlutterIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.288 0L2.25 12.038L5.963 15.75L21.75 0H14.288Z" fill="#41D0FD" />
    <path d="M14.288 12.038L9.775 16.55L14.288 21.063H21.75L14.288 12.038Z" fill="#02569B" />
    <path d="M9.775 16.55L5.963 12.738L2.25 16.55L6.063 20.363L9.775 16.55Z" fill="#0175C2" />
  </svg>
);

const ReactIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0" viewBox="-11.5 -10.2 23 20.4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const NodeJSIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm6 14.5l-6 3.5-6-3.5V7.5l6-3.5 6 3.5v9z" fill="#339933" />
    <circle cx="12" cy="12" r="3" fill="#339933" />
  </svg>
);

const DatabaseIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.06 13.1c-.2-.68-.82-1.1-1.53-1.1h-2.56c.07-.3.12-.6.12-.92 0-2.48-2.02-4.5-4.5-4.5s-4.5 2.02-4.5 4.5c0 .32.05.62.12.92H3.66c-.72 0-1.33.42-1.53 1.1-.25.86.06 1.78.77 2.27l3.6 2.48c.45.3 1 .47 1.55.47h6.9c.55 0 1.1-.17 1.55-.47l3.6-2.48c.7-.49 1.02-1.41.77-2.27zM9.59 11.08c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5z" fill="#336791" />
  </svg>
);

const DockerIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="#2496ED" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.983 8.871h-1.996V6.874h1.996V8.871zM11.51 8.871H9.515V6.874H11.51V8.871zM9.01 8.871H7.014V6.874H9.01V8.871zM6.514 8.871H4.517V6.874H6.514v1.997zM11.51 6.386H9.515V4.389H11.51v1.997zM9.01 6.386H7.014V4.389H9.01v1.997zM13.983 6.386h-1.996V4.389h1.996v1.997zM16.477 8.871h-1.996V6.874h1.996v1.997zM23.993 12.01c-.116-.145-.589-.523-1.745-.523-.39 0-.75.09-1.074.22-.303-1.637-1.545-2.884-3.136-2.884-.336 0-.66.059-.966.17-.432-.612-1.121-1.018-1.905-1.018h-8.199c-.21 0-.414.041-.607.112v8.94c0 .878.715 1.593 1.593 1.593h9.61c.883 0 1.63-.593 1.848-1.428.188-.024.377-.061.564-.112.585-.158 1.157-.502 1.6-1.025.597-.704.992-1.737.992-3.155-.002-1.229-.408-1.722-.576-1.895z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" />
    <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1.5z" />
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.62 1.62 0 0 0-1.63 1.63 1.62 1.62 0 0 0 1.63 1.62 1.63 1.63 0 0 0 1.63-1.62c0-.9-.73-1.63-1.63-1.63z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const XIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DesktopView: React.FC = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    inquiryType: 'Architecture Consulting',
    message: ''
  });
  const [contactMode, setContactMode] = useState<'email' | 'whatsapp'>('email');
  const [whatsappMessage, setWhatsappMessage] = useState('');

  // Theme Toggling Logic
  useEffect(() => {
    const initialTheme = localStorage.getItem('theme') || 'light';
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      setTheme('light');
    }
  }, []);

  // Global cursor-following parallax background logic
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      const x = ((e.clientX - window.innerWidth / 2) / (window.innerWidth / 2)) * 30; // Max 30px parallax
      const y = ((e.clientY - window.innerHeight / 2) / (window.innerHeight / 2)) * 30;
      document.documentElement.style.setProperty('--bg-mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--bg-mouse-y', `${e.clientY}px`);
      document.documentElement.style.setProperty('--bg-parallax-x', `${x}px`);
      document.documentElement.style.setProperty('--bg-parallax-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, []);

  // GSAP Scroll Reveal logic
  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = document.querySelectorAll('.reveal-on-scroll');
      targets.forEach((target) => {
        gsap.fromTo(target,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: target,
              start: 'top bottom-=100px',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactMode === 'email') {
      alert(`Message sent by ${formData.firstName} ${formData.lastName}!`);
    } else {
      if (!whatsappMessage.trim()) return;
      const url = `https://wa.me/6285852698897?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(url, '_blank');
    }
  };

  interface SkillItem {
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    tags: string[];
    isFeatured?: boolean;
  }

  const skills: SkillItem[] = [
    {
      title: 'UI/UX Design',
      subtitle: 'Design & Prototyping',
      icon: <FigmaIcon />,
      tags: ['Figma', 'Wireframing', 'Interactive Prototyping', 'User Persona', 'Design System', 'Auto Layout', 'Component & Variant Systems']
    },
    {
      title: 'Mobile Dev',
      subtitle: 'Cross-platform Apps',
      icon: <FlutterIcon />,
      tags: ['Flutter', 'Dart']
    },
    {
      title: 'Frontend Dev',
      subtitle: 'Interfaces & Web',
      icon: <ReactIcon />,
      tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'NativeScript', 'Responsive Design']
    },
    {
      title: 'Backend Dev',
      subtitle: 'APIs & Server-side',
      icon: <NodeJSIcon />,
      tags: ['Laravel', 'PHP', 'Node.js', 'Go (Golang)', 'WordPress', 'API Integration', 'CMS']
    },
    {
      title: 'Database',
      subtitle: 'Data Storage',
      icon: <DatabaseIcon />,
      tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Supabase', 'Firebase']
    },
    {
      title: 'DevOps & Tools',
      subtitle: 'Deployment & Workflow',
      icon: <DockerIcon />,
      tags: ['Git', 'GitHub', 'Docker (Multi-Container)', 'Vercel', 'Postman', 'Figma', 'Canva', 'Kaggle']
    },
    {
      title: 'AI-Assisted Development',
      subtitle: 'Modern AI-powered workflows',
      icon: <SparklesIcon />,
      tags: ['Vibe Coding', 'Prompt Engineering for Developers', 'Claude', 'Cursor', 'Gemini', 'AI-Powered Tools'],
      isFeatured: true
    }
  ];

  // Photo Album states
  const [albumPhotos, setAlbumPhotos] = useState([
    {
      id: 1,
      src: '/cert_cloud_fundamentals.png',
      title: 'Cloud Computing Fundamentals',
      desc: 'Issued by IBM SkillsBuild. Demonstrates verified foundational knowledge of cloud models, virtualization, cloud service architectures, and hosting providers.',
      verifyUrl: 'https://www.credly.com/badges/d2029663-8d6b-4f70-a5f0-134daec11c2c',
      pdfUrl: '/cert_cloud_fundamentals.pdf'
    },
    {
      id: 2,
      src: '/cert_journey_orchestrating.png',
      title: 'Journey to Cloud: Orchestrating your Solution',
      desc: 'Issued by IBM SkillsBuild. Represents 20 hours of training in cloud orchestration tools, deployments, automation templates, and multi-tenant environment management.',
      pdfUrl: '/cert_journey_orchestrating.pdf'
    },
    {
      id: 3,
      src: '/cert_cisco_linux.png',
      title: 'Partner: NDG Linux Unhatched',
      desc: 'Issued by Cisco Networking Academy. Verifies hands-on command-line expertise, Linux directory layout, permissions, scripting fundamentals, and system configuration.',
      pdfUrl: '/cert_cisco_linux.pdf'
    },
    {
      id: 4,
      src: '/cert_journey_transforming.png',
      title: 'Journey to Cloud: Transforming your Culture',
      desc: 'Issued by IBM SkillsBuild. Represents 10 hours of training in modern software engineering culture, DevOps methodologies, collaboration paradigms, and cloud migration frameworks.',
      pdfUrl: '/cert_journey_transforming.pdf'
    },
    {
      id: 5,
      src: '/cert_journey_envisioning.png',
      title: 'Journey to Cloud: Envisioning Your Solution',
      desc: 'Issued by IBM SkillsBuild. Represents 5 hours of foundational solutioning, architecting options, mapping business goals to cloud technology, and design thinking.',
      pdfUrl: '/cert_journey_envisioning.pdf'
    },
  ]);
  const [dismissDirection, setDismissDirection] = useState<'left' | 'right' | null>(null);
  const [photoDragStart, setPhotoDragStart] = useState<number | null>(null);
  const [photoDragOffset, setPhotoDragOffset] = useState<number>(0);



  // Photo Album handlers
  const handleNextPhoto = (dir: 'left' | 'right' = 'right') => {
    if (dismissDirection) return;
    setDismissDirection(dir);
    setTimeout(() => {
      setAlbumPhotos((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
      setDismissDirection(null);
      setPhotoDragOffset(0);
    }, 300);
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    // Calculate dynamic 3D tilt angles (max 6 degrees to keep it subtle and elegant)
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  const handlePhotoMouseDown = (e: React.MouseEvent) => {
    setPhotoDragStart(e.clientX);
  };

  const handlePhotoMouseMove = (e: React.MouseEvent) => {
    if (photoDragStart !== null) {
      setPhotoDragOffset(e.clientX - photoDragStart);
    }
  };

  const handlePhotoMouseUp = () => {
    if (photoDragStart !== null) {
      const threshold = 100;
      if (photoDragOffset > threshold) {
        handleNextPhoto('right');
      } else if (photoDragOffset < -threshold) {
        handleNextPhoto('left');
      } else {
        setPhotoDragOffset(0);
      }
      setPhotoDragStart(null);
    }
  };

  const handlePhotoMouseLeave = () => {
    if (photoDragStart !== null) {
      handlePhotoMouseUp();
    }
  };

  const handlePhotoTouchStart = (e: React.TouchEvent) => {
    setPhotoDragStart(e.touches[0].clientX);
  };

  const handlePhotoTouchMove = (e: React.TouchEvent) => {
    if (photoDragStart !== null) {
      setPhotoDragOffset(e.touches[0].clientX - photoDragStart);
    }
  };

  const handlePhotoTouchEnd = () => {
    if (photoDragStart !== null) {
      const threshold = 80;
      if (photoDragOffset > threshold) {
        handleNextPhoto('right');
      } else if (photoDragOffset < -threshold) {
        handleNextPhoto('left');
      } else {
        setPhotoDragOffset(0);
      }
      setPhotoDragStart(null);
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f8fafe] dark:bg-slate-950 text-[#2c3749] dark:text-slate-200 font-sans selection:bg-sky-500 selection:text-white transition-colors duration-300">
      {/* Global Interactive Background Materials */}
      <div className="pointer-events-none fixed inset-0 -z-40 overflow-hidden">
        {/* Dynamic Spotlight Glow */}
        <div
          className="absolute inset-0 opacity-40 dark:opacity-30 transition-opacity duration-500"
          style={{
            background: `radial-gradient(800px circle at var(--bg-mouse-x, 50vw) var(--bg-mouse-y, 50vh), rgba(14, 165, 233, 0.08), rgba(234, 179, 8, 0.04) 50%, transparent 100%)`
          }}
        />
        {/* Floating Parallax Material Orb 1 */}
        <div
          className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-gradient-to-br from-sky-400/15 to-yellow-300/10 dark:from-sky-500/10 dark:to-yellow-500/5 rounded-full blur-3xl transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(var(--bg-parallax-x, 0px), var(--bg-parallax-y, 0px), 0)`
          }}
        />
        {/* Floating Parallax Material Orb 2 */}
        <div
          className="absolute bottom-[25%] right-[5%] w-[450px] h-[450px] bg-gradient-to-tl from-yellow-300/15 to-sky-300/10 dark:from-yellow-500/10 dark:to-sky-500/5 rounded-full blur-3xl transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(calc(var(--bg-parallax-x, 0px) * -1.2), calc(var(--bg-parallax-y, 0px) * -1.2), 0)`
          }}
        />
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP SIDE RAILS & AMBIENT FX (VISIBLE ON SCREENS >= 1380px)            */}
      {/* ========================================================================= */}

      {/* --- LEFT SIDE: Example 2 - Aksen Visual Blueprint Grid Lines --- */}
      <div
        className="pointer-events-none fixed left-0 top-0 bottom-0 w-[calc((100vw-1200px)/2)] hidden min-[1380px]:block overflow-hidden -z-30 select-none"
        aria-hidden="true"
      >
        {/* Blueprint fine coordinate grid */}
        <div
          className="absolute inset-0 opacity-[0.06] dark:opacity-[0.14]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(59, 130, 246, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(59, 130, 246, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px'
          }}
        />
        {/* Subtle engineering crosshairs & vertical alignment line */}
        <div className="absolute right-6 top-1/4 text-blue-500/30 dark:text-blue-400/25 font-mono text-xs">+</div>
        <div className="absolute right-6 top-1/2 text-blue-500/30 dark:text-blue-400/25 font-mono text-xs">+</div>
        <div className="absolute right-6 top-3/4 text-blue-500/30 dark:text-blue-400/25 font-mono text-xs">+</div>
        <div className="absolute right-6 top-24 bottom-24 w-px border-r border-dashed border-blue-500/15 dark:border-blue-400/15" />
      </div>

      {/* --- LEFT SIDE: Example 1 - Fixed Social Icons Dock --- */}
      <aside
        className="fixed left-5 2xl:left-8 top-[32%] -translate-y-1/2 z-40 hidden min-[1380px]:flex flex-col items-center gap-3.5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 rounded-2xl py-4 px-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-all duration-300 group"
        aria-label="Social Navigation"
      >
        {[
          { icon: <GitHubIcon />, href: 'https://github.com/BangDuta', label: 'GitHub' },
          { icon: <LinkedInIcon />, href: 'https://www.linkedin.com/in/dutazaha/', label: 'LinkedIn' },
          { icon: <InstagramIcon />, href: 'https://www.instagram.com/duta.jpeg/', label: 'Instagram' },
          { icon: <XIcon />, href: 'https://x.com/MuhDuta3', label: 'X (Twitter)' },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="relative group/icon p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50/80 dark:hover:bg-slate-800/80 transition-all duration-200 hover:scale-110"
          >
            {item.icon}
            {/* Tooltip on hover */}
            <span className="absolute left-full ml-3 px-2 py-1 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-bold rounded-md opacity-0 pointer-events-none group-hover/icon:opacity-100 transition-opacity whitespace-nowrap shadow-md z-50">
              {item.label}
            </span>
          </a>
        ))}
      </aside>

      {/* --- LEFT SIDE: Example 3 - Code Editor & Line Numbers --- */}
      <div
        className="pointer-events-none fixed left-6 2xl:left-8 bottom-12 z-30 hidden min-[1380px]:flex flex-col items-center gap-1.5 font-mono text-[11px] text-slate-300 dark:text-slate-700/60 select-none"
        aria-hidden="true"
      >
        {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15'].map((num) => (
          <span key={num} className="leading-none transition-colors duration-200 hover:text-blue-500">
            {num}
          </span>
        ))}
      </div>

      {/* --- RIGHT SIDE: Example 3 - Dot Matrix & Ambient Glow FX --- */}
      <div
        className="pointer-events-none fixed right-0 top-0 bottom-0 w-[calc((100vw-1200px)/2)] hidden min-[1380px]:block overflow-hidden -z-30 select-none"
        aria-hidden="true"
      >
        {/* Pola Titik (Dot Matrix Grid) at Top-Right */}
        <div
          className="absolute top-10 right-4 w-60 h-72 opacity-20 dark:opacity-25"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(59, 130, 246, 0.5) 1.5px, transparent 1.5px)`,
            backgroundSize: '20px 20px'
          }}
        />
        {/* Ambient Warm Orange/Amber Glow at Bottom-Right */}
        <div className="absolute bottom-8 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-amber-500/20 via-orange-500/10 to-transparent rounded-full blur-3xl opacity-60 dark:opacity-40" />
      </div>

      {/* --- RIGHT SIDE: Example 1 - Fixed Floating Sidebar (Vertical Text) --- */}
      <aside
        className="fixed right-5 2xl:right-8 top-[32%] -translate-y-1/2 z-40 hidden min-[1380px]:flex flex-col items-center"
        aria-label="Direct Email Link"
      >
        <a
          href="mailto:dutapintar999@gmail.com"
          className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-amber-500/40 via-sky-500/30 to-blue-600/40 shadow-[0_10px_30px_rgba(245,158,11,0.08)] hover:shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02]"
          title="Direct Email: dutapintar999@gmail.com"
        >
          <div className="bg-white/85 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl py-6 px-2.5 flex flex-col items-center gap-3">
            {/* Top Indicator Dot */}
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500/70 group-hover:bg-amber-500 transition-colors" />

            {/* Rotated Vertical Text */}
            <span
              className="font-mono text-xs tracking-wider text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors select-none"
              style={{ writingMode: 'vertical-rl' }}
            >
              Contact: dutapintar999@gmail.com
            </span>

            {/* Mail Icon at Bottom */}
            <svg className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        </a>
      </aside>

      {/* --- RIGHT SIDE: Example 2 - Floating Status Badge (Quick Info) --- */}
      <div
        className="fixed right-5 2xl:right-8 top-[62%] -translate-y-1/2 z-40 hidden min-[1380px]:block"
        aria-label="Availability Status"
      >
        <a
          href="https://qqltech.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-white/85 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/50 shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-all duration-300 hover:scale-[1.03]"
          title="Currently intern at qqltech.com (Visit Website)"
        >
          {/* Pulsing Green Beacon */}
          <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>

          {/* Status Label */}
          <span className="text-xs font-medium text-slate-700 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors whitespace-nowrap">
            Currently intern at <span className="font-semibold underline underline-offset-2">qqltech.com</span>
          </span>

          {/* External Link Arrow */}
          <svg className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#f8fafe]/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-900 px-12 py-5 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-2">
          {/* Logo SVG Icon */}
          <div className="w-6 h-6 bg-slate-900 dark:bg-white rounded flex items-center justify-center text-white dark:text-slate-950 font-mono text-xs font-bold shadow-sm">
            X
          </div>
          <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white font-outfit">DutaZaHa</span>
        </div>
        <nav className="flex items-center gap-8 font-medium text-slate-600 dark:text-slate-400">
          <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Exp</a>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            className="bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-5 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 hover:shadow-md transition-all"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Main Container */}
      <main className="max-w-[1200px] mx-auto px-6 py-16 space-y-24">

        {/* Hero Section */}
        <section id="about" className="grid grid-cols-12 gap-12 items-center scroll-mt-24">
          {/* Hero Left Content */}
          <div className="col-span-7 space-y-6">
            <span className="inline-block bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase">
              Informatics Engineering Senior System & Developer
            </span>
            <h1 className="text-[54px] font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white font-outfit">
              Muhammad Duta Zainul Hakim
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
              Seasoned IT Professional with over 1 years of experience in cloud architecture, network security, and full-stack implementation. Specializing in high-performance computing environments and mission-critical system reliability.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="/CV_Muhammad_Duta_Zainul_Hakim.pdf"
                download="CV_Muhammad_Duta_Zainul_Hakim.pdf"
                className="bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 hover:shadow-md transition-all"
              >
                Download Resume
              </a>
              <a
                href="#projects"
                className="bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50/40 dark:hover:bg-slate-800 transition-all"
              >
                View Case Studies
              </a>
            </div>
          </div>

          {/* Hero Right Avatar Image */}
          <div className="col-span-5 relative flex justify-end">
            {/* Background Blob */}
            <div className="absolute -z-10 w-[320px] h-[320px] bg-gradient-to-tr from-sky-400/30 via-teal-350/20 to-yellow-300/25 dark:from-sky-500/20 dark:via-teal-500/15 dark:to-yellow-500/15 rounded-full blur-3xl right-10 top-10 animate-float" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl w-[360px] h-[360px]">
              <img
                src="/avatar_desktop.jpg"
                alt="Senior Systems Engineer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Technical Proficiency Section */}
        <section id="skills" className="space-y-8 relative scroll-mt-24">
          <div className="flex justify-between items-end">
            <div>
              <ScrollFloat
                scrollStart="top bottom-=50px"
                scrollEnd="bottom center+=100px"
                stagger={0.03}
                textClassName="text-3xl font-bold text-slate-900 dark:text-white font-outfit"
              >
                Technical Proficiency
              </ScrollFloat>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Core competencies and technological stack expertise.</p>
            </div>
          </div>

          {/* Bento Grid Area */}
          <div className="relative group/skills select-none">
            {/* Bento Grid */}
            <div className="grid grid-cols-12 gap-6">
              {skills.map((skill, index) => {
                // Determine layout spans
                // Row 1: UI/UX (col-span-6), Mobile (col-span-3), Frontend (col-span-3)
                // Row 2: Backend (col-span-3), Database (col-span-3), DevOps & Tools (col-span-6)
                // Row 3: AI-Assisted Development (col-span-12)
                const colSpan = index === 0 || index === 5 ? 'col-span-6' : index === 6 ? 'col-span-12' : 'col-span-3';

                return (
                  <div
                    key={skill.title}
                    className={`bg-white dark:bg-slate-900/40 border ${skill.isFeatured
                      ? 'border-blue-500 dark:border-blue-500 shadow-md shadow-blue-500/5'
                      : 'border-blue-100 dark:border-slate-800/80'
                      } rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all glow-card tilt-card reveal-on-scroll ${colSpan}`}
                    onMouseMove={handleCardMouseMove}
                    onMouseLeave={handleCardMouseLeave}
                  >
                    <div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-850 shadow-sm flex items-center justify-center flex-shrink-0">
                          {skill.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit">
                              {skill.title}
                            </h3>
                            {skill.isFeatured && (
                              <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                                Featured
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {skill.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mt-6">
                        {skill.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`${skill.isFeatured
                              ? 'bg-blue-600 text-white border border-blue-400'
                              : 'bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                              } text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="space-y-8 scroll-mt-24">
          <div className="flex justify-between items-end">
            <div>
              <ScrollFloat
                scrollStart="top bottom-=50px"
                scrollEnd="bottom center+=100px"
                stagger={0.03}
                textClassName="text-3xl font-bold text-slate-900 dark:text-white font-outfit"
              >
                Featured Projects
              </ScrollFloat>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Selected works in enterprise-level implementation.</p>
            </div>
            <a href="#all-projects" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1">
              View All Projects
            </a>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="group space-y-4 reveal-on-scroll">
              <div
                className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all glow-card tilt-card"
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
              >
                <div className="h-64 overflow-hidden bg-slate-100 dark:bg-slate-950 relative">
                  <img
                    src="/project_hris.png"
                    alt="Human Resource Information System, - Temprina"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit">Human Resource Information System, - Temprina</h3>
                    <span className="text-slate-400 font-mono text-sm font-semibold">2026</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    Implemented a feature for klaim health insurance reportation, for 1000+ employees.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['PostgreSQL', 'Blade', 'PHP'].map((tag) => (
                      <span key={tag} className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold px-2.5 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group space-y-4 reveal-on-scroll">
              <div
                className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all glow-card tilt-card"
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
              >
                <div className="h-64 overflow-hidden bg-slate-100 dark:bg-slate-950 relative">
                  <img
                    src="/project_zero_trust.png"
                    alt="Fotocopy Sekitar"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit">Fotocopy Sekitar</h3>
                    <span className="text-slate-400 font-mono text-sm font-semibold">2026</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    A Flutter & Node.js (Express + Firestore) based directory and route navigation application to find the nearest printing and photocopying services around the campus area in real-time.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['Flutter', 'Node.js', 'Express', 'Firestore'].map((tag) => (
                      <span key={tag} className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold px-2.5 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Project 3 - HRIS MSC */}
            <div className="group space-y-4 reveal-on-scroll">
              <div
                className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all glow-card tilt-card h-full"
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
              >
                <div className="h-64 overflow-hidden bg-black relative">
                  <img
                    src="/project_hris_msc.jpg"
                    alt="Human Resource Information System - MSC"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center gap-3">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit">Human Resource Information System - MSC</h3>
                    <span className="text-slate-400 font-mono text-sm font-semibold flex-shrink-0">2026</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    Developed printout and data filtering features to streamline HR reporting, employee lookup, and overtime recap workflows.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['PostgreSQL', 'Blade', 'PHP'].map((tag) => (
                      <span key={tag} className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold px-2.5 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Project 4 - HRIS BBS */}
            <div className="group space-y-4 reveal-on-scroll">
              <div
                className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all glow-card tilt-card h-full"
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
              >
                <div className="h-64 overflow-hidden bg-black relative">
                  <img
                    src="/project_hris_bbs.png"
                    alt="Human Resource Information System - BBS"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center gap-3">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit">Human Resource Information System - BBS</h3>
                    <span className="text-slate-400 font-mono text-sm font-semibold flex-shrink-0">2026</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    Developed payroll calculation and approval workflows for leave and overtime submissions, including salary and overtime payroll processing.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['PostgreSQL', 'Blade', 'PHP'].map((tag) => (
                      <span key={tag} className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold px-2.5 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Journey Section */}
        <section id="experience" className="space-y-8 scroll-mt-24">
          <div>
            <ScrollFloat
              scrollStart="top bottom-=50px"
              scrollEnd="bottom center+=100px"
              stagger={0.03}
              textClassName="text-3xl font-bold text-slate-900 dark:text-white font-outfit"
            >
              Professional Journey
            </ScrollFloat>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Experience timeline across leading tech firms.</p>
          </div>

          {/* Timeline Stack */}
          <div className="space-y-6">
            {/* Timeline Item 1 */}
            <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850 p-6 pl-10 shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-4 reveal-on-scroll">
              <div className="absolute left-6 top-7 w-3 h-3 rounded-full bg-blue-600 border-[3px] border-blue-50 dark:border-slate-900 ring-2 ring-blue-500/20" />
              <div className="space-y-2 max-w-3xl">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit">Full Stack developer , ERP & HRIS Architect </h3>
                <p className="text-slate-400 dark:text-slate-500 text-sm font-semibold">
                  Quantum Leap <span className="font-light">| Rungkut Asri , Surabaya</span>
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mt-2">
                  Designing Business process for major company such as temprina with 1000+ users and multiple branches, maintain and manage their ERP, while onboarding new clients, developing new features, and providing technical support to users.
                </p>
              </div>
              <span className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-mono text-xs font-bold px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/50 self-start md:self-auto">
                June,2026 - PRESENT
              </span>
            </div>


          </div>
        </section>

        {/* Certifications Section */}
        <section id="album" className="grid grid-cols-12 gap-12 items-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 p-12 shadow-sm scroll-mt-24 reveal-on-scroll">
          {/* Left info column */}
          <div className="col-span-5 space-y-6">
            <div>
              <span className="inline-block bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase">
                Certifications
              </span>
              <ScrollFloat
                scrollStart="top bottom-=50px"
                scrollEnd="bottom center+=100px"
                stagger={0.03}
                textClassName="text-3xl font-bold text-slate-900 dark:text-white font-outfit mt-3"
              >
                Credential Showcase
              </ScrollFloat>
              <p className="text-slate-500 dark:text-slate-400 mt-2 leading-relaxed text-sm">
                Drag or swipe the cards left or right to browse through my professional certificates and credentials.
              </p>
            </div>

            {/* Active Card description */}
            <div className="bg-[#f8fafe] dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded-2xl p-6 shadow-sm min-h-[140px] flex flex-col justify-between transition-all duration-300">
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white font-outfit">
                  {albumPhotos[0].title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-450 mt-2 leading-relaxed">
                  {albumPhotos[0].desc}
                </p>
              </div>
              <div className="flex gap-3 mt-4">
                {(albumPhotos[0] as any).pdfUrl && (
                  <a
                    href={(albumPhotos[0] as any).pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
                  >
                    View PDF
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
                {(albumPhotos[0] as any).verifyUrl && (
                  <a
                    href={(albumPhotos[0] as any).verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 text-[11px] font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
                  >
                    Verify Online
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right card deck column */}
          <div className="col-span-7 flex justify-center items-center h-[360px] relative select-none">
            <div className="relative w-[360px] h-[260px] mb-8">
              {albumPhotos.map((photo, index) => {
                if (index > 2) return null;

                const isTop = index === 0;
                const isSecond = index === 1;
                const isThird = index === 2;

                let scale = 1;
                let translateY = 0;
                let zIndex = 30 - index * 10;
                let opacity = 1;
                let rotate = 0;
                let translateX = 0;

                if (isTop) {
                  scale = 1;
                  translateY = 0;
                  if (photoDragStart !== null) {
                    translateX = photoDragOffset;
                    rotate = photoDragOffset * 0.05;
                  } else if (dismissDirection) {
                    translateX = dismissDirection === 'right' ? 400 : -400;
                    rotate = dismissDirection === 'right' ? 15 : -15;
                    opacity = 0;
                  }
                } else if (isSecond) {
                  if (dismissDirection || photoDragStart !== null) {
                    const progress = photoDragStart !== null ? Math.min(Math.abs(photoDragOffset) / 100, 1) : 1;
                    scale = 0.95 + 0.05 * progress;
                    translateY = 16 - 16 * progress;
                    opacity = 0.85 + 0.15 * progress;
                  } else {
                    scale = 0.95;
                    translateY = 16;
                    opacity = 0.85;
                  }
                } else if (isThird) {
                  if (dismissDirection || photoDragStart !== null) {
                    const progress = photoDragStart !== null ? Math.min(Math.abs(photoDragOffset) / 100, 1) : 1;
                    scale = 0.9 + 0.05 * progress;
                    translateY = 32 - 16 * progress;
                    opacity = 0.5 + 0.35 * progress;
                  } else {
                    scale = 0.9;
                    translateY = 32;
                    opacity = 0.5;
                  }
                }

                return (
                  <div
                    key={photo.id}
                    style={{
                      transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                      zIndex,
                      opacity,
                    }}
                    className={`absolute w-full h-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl transition-all duration-300 touch-pan-y ${isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                      }`}
                    onMouseDown={isTop ? handlePhotoMouseDown : undefined}
                    onMouseMove={isTop ? handlePhotoMouseMove : undefined}
                    onMouseUp={isTop ? handlePhotoMouseUp : undefined}
                    onMouseLeave={isTop ? handlePhotoMouseLeave : undefined}
                    onTouchStart={isTop ? handlePhotoTouchStart : undefined}
                    onTouchMove={isTop ? handlePhotoTouchMove : undefined}
                    onTouchEnd={isTop ? handlePhotoTouchEnd : undefined}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                    {/* Shadow overlay at bottom of card */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3D Gallery Section */}
        <section id="interactive-dome" className="space-y-6 reveal-on-scroll scroll-mt-24">
          <div className="text-center space-y-2">
            <span className="inline-block bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase">
              3D Interactive Dome
            </span>
            <ScrollFloat
              scrollStart="top bottom-=50px"
              scrollEnd="bottom center+=100px"
              stagger={0.03}
              textClassName="text-3xl font-bold text-slate-900 dark:text-white font-outfit mt-3"
            >
              Interactive Portfolio Gallery
            </ScrollFloat>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed mt-2">
              Drag left, right, up, or down to explore a panoramic 3D dome showcase of my certifications, projects, and workspaces. Click on any tile to enlarge it.
            </p>
          </div>
          <div className="w-full h-[480px] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-[#0e0c15] relative shadow-inner">
            <DomeGallery
              images={[
                { src: '/cert_cloud_fundamentals.png', alt: 'Cloud Computing Fundamentals' },
                { src: '/cert_journey_orchestrating.png', alt: 'Journey to Cloud: Orchestrating your Solution' },
                { src: '/cert_cisco_linux.png', alt: 'Partner: NDG Linux Unhatched' },
                { src: '/cert_journey_transforming.png', alt: 'Journey to Cloud: Transforming your Culture' },
                { src: '/cert_journey_envisioning.png', alt: 'Journey to Cloud: Envisioning Your Solution' },
                { src: '/project_hris.png', alt: 'Human Resource Information System - Temprina' },
                { src: '/project_zero_trust.png', alt: 'Fotocopy Sekitar' },
                { src: '/dgallery1.JPG', alt: 'Gallery Photo 1' },
                { src: '/dgallery2.JPG', alt: 'Gallery Photo 2' },
                { src: '/dgalery3.JPG', alt: 'Gallery Photo 3' },
                { src: '/dgallery4.JPG', alt: 'Gallery Photo 4' },
                { src: '/dgallery5.jpg', alt: 'Gallery Photo 5' },
                { src: '/dgallery6.jpeg', alt: 'Gallery Photo 6' }
              ]}
              fit={0.75}
              maxVerticalRotationDeg={12}
              segments={20}
              dragDampening={3}
              grayscale={false}
              overlayBlurColor="#0e0c15"
              openedImageWidth="640px"
              openedImageHeight="360px"
            />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="grid grid-cols-12 gap-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850 p-12 shadow-sm scroll-mt-24 reveal-on-scroll">
          {/* Contact Details Left */}
          <div className="col-span-5 space-y-8 pr-6">
            <div className="space-y-4">
              <ScrollFloat
                scrollStart="top bottom-=50px"
                scrollEnd="bottom center+=100px"
                stagger={0.02}
                textClassName="text-3xl font-bold text-slate-900 dark:text-white font-outfit leading-tight"
              >
                Let's Discuss Your Next Build
              </ScrollFloat>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Looking for a technical consultant or architect for your enterprise project? I'm currently open to selective consulting opportunities and senior leadership roles.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900/30">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Professional Email</p>
                  <a href="mailto:dutapintar999@gmail.com" className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    dutapintar999@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900/30">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.511 0 9.998-4.486 10-9.997.001-2.67-1.03-5.18-2.903-7.051C16.49 1.684 13.979.651 11.999.65 6.491.65 2.007 5.132 2.003 10.64c-.001 1.765.485 3.49 1.408 5.013l-.927 3.39 3.484-.914zM18.23 15.65c-.3-.15-1.78-.88-2.06-.98-.28-.1-.49-.15-.69.15-.2.3-.78.98-.96 1.18-.18.2-.36.23-.66.08-1.59-.8-2.58-1.43-3.57-3.13-.26-.45-.26-.88-.08-1.06.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.6-.09-.15-.69-1.66-.95-2.28-.25-.61-.51-.52-.69-.53-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.4-.29.32-1.1.98-1.1 2.4 0 1.42 1.03 2.8 1.17 2.99.14.19 2.03 3.1 4.92 4.35.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.56-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.08-.12-.29-.2-.59-.35z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">WhatsApp</p>
                  <a href="https://wa.me/6285852698897" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    +62 858-5269-8897
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900/30">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Location</p>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Surabaya, Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Right */}
          <div className="col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Direct Quick Options */}
              <div className="flex flex-col sm:flex-row justify-start items-center gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setContactMode('whatsapp')}
                  className={`flex items-center justify-center gap-2 font-bold text-xs px-6 py-3.5 rounded-lg shadow-sm transition-all duration-200 uppercase flex-1 w-full ${contactMode === 'whatsapp'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.511 0 9.998-4.486 10-9.997.001-2.67-1.03-5.18-2.903-7.051C16.49 1.684 13.979.651 11.999.65 6.491.65 2.007 5.132 2.003 10.64c-.001 1.765.485 3.49 1.408 5.013l-.927 3.39 3.484-.914zM18.23 15.65c-.3-.15-1.78-.88-2.06-.98-.28-.1-.49-.15-.69.15-.2.3-.78.98-.96 1.18-.18.2-.36.23-.66.08-1.59-.8-2.58-1.43-3.57-3.13-.26-.45-.26-.88-.08-1.06.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.6-.09-.15-.69-1.66-.95-2.28-.25-.61-.51-.52-.69-.53-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.4-.29.32-1.1.98-1.1 2.4 0 1.42 1.03 2.8 1.17 2.99.14.19 2.03 3.1 4.92 4.35.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.56-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.08-.12-.29-.2-.59-.35z" />
                  </svg>
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => setContactMode('email')}
                  className={`flex items-center justify-center gap-2 font-bold text-xs px-6 py-3.5 rounded-lg shadow-sm transition-all duration-200 uppercase flex-1 w-full ${contactMode === 'email'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                >
                  <svg className="w-4 h-4 fill-none stroke-currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email Form
                </button>
              </div>

              <div className="flex items-center my-4">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800/80"></div>
                <span className="mx-3 text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">
                  {contactMode === 'email' ? 'Fill Email form below' : 'Type WhatsApp message below'}
                </span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800/80"></div>
              </div>

              {contactMode === 'email' ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">First Name</label>
                      <input
                        type="text"
                        id="firstName"
                        placeholder="John"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full bg-[#f8fafe] dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 dark:text-white transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Last Name</label>
                      <input
                        type="text"
                        id="lastName"
                        placeholder="Doe"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full bg-[#f8fafe] dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 dark:text-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Professional Email</label>
                    <input
                      type="email"
                      id="email"
                      placeholder="john@company.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#f8fafe] dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 dark:text-white transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell me about your project..."
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#f8fafe] dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 dark:text-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold py-4 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-sm hover:shadow"
                  >
                    Send Message
                  </button>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <label htmlFor="whatsappMessage" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">WhatsApp Message</label>
                    <textarea
                      id="whatsappMessage"
                      rows={6}
                      placeholder="Type your WhatsApp message here..."
                      required
                      value={whatsappMessage}
                      onChange={(e) => setWhatsappMessage(e.target.value)}
                      className="w-full bg-[#f8fafe] dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 dark:text-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold py-4 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-sm hover:shadow"
                  >
                    Send via WhatsApp
                  </button>
                </>
              )}
            </form>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 dark:border-slate-900 bg-white dark:bg-slate-950 py-10 mt-16 px-6 sm:px-12 transition-colors duration-300">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white font-outfit">Duta</span>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-light">
              &copy; 2026 IT Professional Portfolio. Built with Precision.
            </p>
          </div>

          {/* Social Media Links with Interactive Icons */}
          <div className="flex items-center gap-3">
            {[
              { icon: <GitHubIcon />, href: 'https://github.com/BangDuta', label: 'GitHub' },
              { icon: <LinkedInIcon />, href: 'https://www.linkedin.com/in/dutazaha/', label: 'LinkedIn' },
              { icon: <InstagramIcon />, href: 'https://www.instagram.com/duta.jpeg/', label: 'Instagram' },
              { icon: <XIcon />, href: 'https://x.com/MuhDuta3', label: 'X (Twitter)' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                title={item.label}
                className="group relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-50/50 dark:hover:bg-slate-800 transition-all duration-200 hover:scale-110 shadow-sm"
              >
                {item.icon}
                <span className="absolute -top-8 px-2 py-0.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-medium rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md z-50">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DesktopView;
