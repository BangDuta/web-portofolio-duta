import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from './ScrollFloat';
import DomeGallery from './DomeGallery';

gsap.registerPlugin(ScrollTrigger);

const FigmaIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 0H9.5C4.25 0 0 4.25 0 9.5C0 14.75 4.25 19 9.5 19H19V0Z" fill="#F24E1E"/>
    <path d="M38 9.5C38 4.25 33.75 0 28.5 0H19V19H28.5C33.75 19 38 14.75 38 9.5Z" fill="#FF7262"/>
    <path d="M19 19H9.5C4.25 19 0 23.25 0 28.5C0 33.75 4.25 38 9.5 38H19V19Z" fill="#A259FF"/>
    <path d="M38 28.5C38 23.25 33.75 19 28.5 19H19V38H28.5C33.75 38 38 33.75 38 28.5Z" fill="#1ABC9C"/>
    <path d="M9.5 38C4.25 38 0 42.25 0 47.5C0 52.75 4.25 57 9.5 57C14.75 57 19 52.75 19 47.5V38H9.5Z" fill="#0ACF83"/>
  </svg>
);

const FlutterIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.288 0L2.25 12.038L5.963 15.75L21.75 0H14.288Z" fill="#41D0FD"/>
    <path d="M14.288 12.038L9.775 16.55L14.288 21.063H21.75L14.288 12.038Z" fill="#02569B"/>
    <path d="M9.775 16.55L5.963 12.738L2.25 16.55L6.063 20.363L9.775 16.55Z" fill="#0175C2"/>
  </svg>
);

const ReactIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="-11.5 -10.2 23 20.4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
    <g stroke="#61DAFB" strokeWidth="1">
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

const NodeJSIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm6 14.5l-6 3.5-6-3.5V7.5l6-3.5 6 3.5v9z" fill="#339933"/>
    <circle cx="12" cy="12" r="3" fill="#339933"/>
  </svg>
);

const DatabaseIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.06 13.1c-.2-.68-.82-1.1-1.53-1.1h-2.56c.07-.3.12-.6.12-.92 0-2.48-2.02-4.5-4.5-4.5s-4.5 2.02-4.5 4.5c0 .32.05.62.12.92H3.66c-.72 0-1.33.42-1.53 1.1-.25.86.06 1.78.77 2.27l3.6 2.48c.45.3 1 .47 1.55.47h6.9c.55 0 1.1-.17 1.55-.47l3.6-2.48c.7-.49 1.02-1.41.77-2.27zM9.59 11.08c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5z" fill="#336791"/>
  </svg>
);

const DockerIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="#2496ED" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.983 8.871h-1.996V6.874h1.996V8.871zM11.51 8.871H9.515V6.874H11.51V8.871zM9.01 8.871H7.014V6.874H9.01V8.871zM6.514 8.871H4.517V6.874H6.514v1.997zM11.51 6.386H9.515V4.389H11.51v1.997zM9.01 6.386H7.014V4.389H9.01v1.997zM13.983 6.386h-1.996V4.389h1.996v1.997zM16.477 8.871h-1.996V6.874h1.996v1.997zM23.993 12.01c-.116-.145-.589-.523-1.745-.523-.39 0-.75.09-1.074.22-.303-1.637-1.545-2.884-3.136-2.884-.336 0-.66.059-.966.17-.432-.612-1.121-1.018-1.905-1.018h-8.199c-.21 0-.414.041-.607.112v8.94c0 .878.715 1.593 1.593 1.593h9.61c.883 0 1.63-.593 1.848-1.428.188-.024.377-.061.564-.112.585-.158 1.157-.502 1.6-1.025.597-.704.992-1.737.992-3.155-.002-1.229-.408-1.722-.576-1.895z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z"/>
    <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1.5z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.62 1.62 0 0 0-1.63 1.63 1.62 1.62 0 0 0 1.63 1.62 1.63 1.63 0 0 0 1.63-1.62c0-.9-.73-1.63-1.63-1.63z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const XIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const NavUserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
  </svg>
);

const NavTerminalIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <rect width="18" height="14" x="3" y="5" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 9l3 3-3 3M12 15h4" />
  </svg>
);

const NavRocketIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 3.3-2 3.3s2.04-.5 3.3-2L16.5 7.5c1.88-1.88 4.5-2.5 4.5-2.5s-.62 2.62-2.5 4.5L10.5 17.5l-3-3-3 2Z" />
    <path d="m12 5 7 7" />
    <path d="M9 15l3 3" />
  </svg>
);

const NavJourneyIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 18l6-8 5 4 5-9" />
    <circle cx="4" cy="18" r="1.5" fill="currentColor" />
    <circle cx="10" cy="10" r="1.5" fill="currentColor" />
    <circle cx="15" cy="14" r="1.5" fill="currentColor" />
    <circle cx="20" cy="5" r="1.5" fill="currentColor" />
  </svg>
);

const NavGalleryIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="14" height="14" rx="2" />
    <path d="M21 7v12a2 2 0 0 1-2 2H7" />
    <circle cx="7.5" cy="7.5" r="1" fill="currentColor" />
    <path d="m4 13 3-3 5 5" />
  </svg>
);

const NavMailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 6 9-6" />
  </svg>
);

interface SkillField {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  tags: string[];
  isFeatured?: boolean;
}

const MobileView: React.FC = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [activeSection, setActiveSection] = useState('mobile-about');
  const [contactMode, setContactMode] = useState<'email' | 'whatsapp'>('email');
  const [whatsappMessage, setWhatsappMessage] = useState('');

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
      const threshold = 60;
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

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  // Sync theme state with localStorage & classList on mount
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

  // GSAP Scroll Reveal logic
  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = document.querySelectorAll('.reveal-on-scroll');
      targets.forEach((target) => {
        gsap.fromTo(target,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: target,
              start: 'top bottom-=60px',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  // Active Section Detector for Floating Navbar
  useEffect(() => {
    const sections = ['mobile-about', 'mobile-skills', 'mobile-projects', 'mobile-experience', 'mobile-album', 'mobile-contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
      alert(`Message sent by ${formData.name}!`);
    } else {
      if (!whatsappMessage.trim()) return;
      const url = `https://wa.me/6285852698897?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(url, '_blank');
    }
  };

  // Mobile Proficiency Swiper States & Handlers
  const [activeSkillDot, setActiveSkillDot] = useState(2); // Start at index 2 (item 0 in extendedSkills)
  const [skillDragStart, setSkillDragStart] = useState<number | null>(null);
  const [skillDragOffset, setSkillDragOffset] = useState<number>(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 375);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goToSkillPage = (index: number) => {
    setIsTransitionEnabled(true);
    setActiveSkillDot(index);
  };

  const completeSwipeTransition = (nextIndex: number) => {
    setIsTransitionEnabled(true);
    setActiveSkillDot(nextIndex);

    // Wait for the transition to finish, then snap if at boundary duplicates
    setTimeout(() => {
      if (nextIndex === 1) {
        // Jump instantly to index 8 (real item 6)
        setIsTransitionEnabled(false);
        setActiveSkillDot(8);
        setTimeout(() => setIsTransitionEnabled(true), 50);
      } else if (nextIndex === 9) {
        // Jump instantly to index 2 (real item 0)
        setIsTransitionEnabled(false);
        setActiveSkillDot(2);
        setTimeout(() => setIsTransitionEnabled(true), 50);
      }
    }, 300);
  };

  const handleSkillTouchStart = (e: React.TouchEvent) => {
    setSkillDragStart(e.touches[0].clientX);
  };

  const handleSkillTouchMove = (e: React.TouchEvent) => {
    if (skillDragStart !== null) {
      setSkillDragOffset(e.touches[0].clientX - skillDragStart);
    }
  };

  const handleSkillTouchEnd = () => {
    if (skillDragStart !== null) {
      const threshold = 50;
      let nextIndex = activeSkillDot;
      if (skillDragOffset > threshold) {
        // swipe right -> previous card
        nextIndex = activeSkillDot - 1;
      } else if (skillDragOffset < -threshold) {
        // swipe left -> next card
        nextIndex = activeSkillDot + 1;
      }

      setSkillDragOffset(0);
      setSkillDragStart(null);

      if (nextIndex !== activeSkillDot) {
        completeSwipeTransition(nextIndex);
      } else {
        setIsTransitionEnabled(true);
      }
    }
  };

  const handleSkillMouseDown = (e: React.MouseEvent) => {
    setSkillDragStart(e.clientX);
  };

  const handleSkillMouseMove = (e: React.MouseEvent) => {
    if (skillDragStart !== null) {
      setSkillDragOffset(e.clientX - skillDragStart);
    }
  };

  const handleSkillMouseUp = () => {
    if (skillDragStart !== null) {
      const threshold = 50;
      let nextIndex = activeSkillDot;
      if (skillDragOffset > threshold) {
        nextIndex = activeSkillDot - 1;
      } else if (skillDragOffset < -threshold) {
        nextIndex = activeSkillDot + 1;
      }

      setSkillDragOffset(0);
      setSkillDragStart(null);

      if (nextIndex !== activeSkillDot) {
        completeSwipeTransition(nextIndex);
      } else {
        setIsTransitionEnabled(true);
      }
    }
  };

  const skillsData: SkillField[] = [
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

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f8fafe] dark:bg-slate-950 text-[#2c3749] dark:text-slate-200 font-sans selection:bg-sky-500 selection:text-white transition-colors duration-300 pb-28">
      {/* Global Interactive Background Materials */}
      <div className="pointer-events-none fixed inset-0 -z-40 overflow-hidden">
        {/* Floating Parallax Material Orb 1 */}
        <div className="absolute top-[15%] -left-[10%] w-[250px] h-[250px] bg-gradient-to-br from-sky-400/15 to-yellow-300/10 dark:from-sky-500/10 dark:to-yellow-500/5 rounded-full blur-3xl animate-float" />
        {/* Floating Parallax Material Orb 2 */}
        <div className="absolute bottom-[20%] -right-[10%] w-[300px] h-[300px] bg-gradient-to-tl from-yellow-300/15 to-sky-300/10 dark:from-yellow-500/10 dark:to-sky-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      </div>
      {/* Mobile Navbar */}
      <header className="sticky top-0 z-50 bg-[#f8fafe]/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-900 px-4 py-4 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 bg-slate-900 dark:bg-white rounded flex items-center justify-center text-white dark:text-slate-950 font-mono text-[10px] font-bold">
            X
          </div>
          <span className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-white font-outfit">DutaZaHa</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Mobile Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-650 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" 
                strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Content (Mobile Layout) */}
      <main className="px-4 py-8 space-y-12 max-w-[480px] mx-auto">
        
        {/* Hero Section */}
        <section id="mobile-about" className="flex flex-col items-center text-center space-y-5 pt-2 scroll-mt-20">
          {/* Centered Profile Avatar */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/40 via-teal-300/30 to-yellow-300/35 dark:from-sky-500/25 dark:via-teal-500/20 dark:to-yellow-500/20 rounded-2xl blur-lg -z-10 animate-float" />
            <div className="w-[110px] h-[110px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
              <img
                src="/avatar_mobile.jpg"
                alt="Full Stack Developer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="inline-block bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase">
              Informatics Engineering Senior System & Developer
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-outfit mt-2">
              Muhammad Duta Zainul Hakim
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-4">
              Seasoned IT Professional with over 10 years of experience in cloud architecture, network security, and full-stack implementation. Specializing in high-performance computing environments and mission-critical system reliability.
            </p>
          </div>

          {/* Action Buttons (Stacked, Full Width) */}
          <div className="w-full space-y-3 px-4 pt-2">
            <a
              href="/CV_Muhammad_Duta_Zainul_Hakim.pdf"
              download="CV_Muhammad_Duta_Zainul_Hakim.pdf"
              className="flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs tracking-wider py-3.5 rounded-lg shadow-sm hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors uppercase"
            >
              Download Resume
              <svg className="w-3.5 h-3.5 text-white dark:text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
            <a
              href="#mobile-projects"
              className="flex items-center justify-center gap-2 bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/80 font-bold text-xs tracking-wider py-3.5 rounded-lg shadow-sm hover:bg-blue-50/30 dark:hover:bg-slate-800 transition-colors uppercase"
            >
              View Case Studies
              <svg className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </section>

        {/* Technical Core Section - Swipable Carousel */}
        <section id="mobile-skills" className="space-y-5 scroll-mt-20 overflow-x-hidden w-full">
          <div className="px-1 space-y-1">
              <ScrollFloat
                scrollStart="top bottom-=50px"
                scrollEnd="bottom center+=100px"
                stagger={0.03}
                textClassName="text-2xl font-bold text-slate-900 dark:text-white font-outfit"
              >
                Technical Proficiency
              </ScrollFloat>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Core competencies and technological stack expertise.</p>
          </div>

          {/* Extended list for infinite looping */}
          {(() => {
            const extendedSkills = [
              skillsData[skillsData.length - 2],
              skillsData[skillsData.length - 1],
              ...skillsData,
              skillsData[0],
              skillsData[1]
            ];
            const cardWidth = 280;
            const gap = 16;
            const centerX = (screenWidth - cardWidth) / 2;
            const tx = centerX - activeSkillDot * (cardWidth + gap) + skillDragOffset;

            return (
              <>
                <div className="relative w-full h-[215px] select-none overflow-x-visible py-1">
                  <div 
                    className={`flex h-[215px] touch-pan-y ${
                      skillDragStart === null && isTransitionEnabled ? 'transition-transform duration-300 ease-out' : 'transition-none'
                    }`}
                    style={{
                      transform: `translate3d(${tx}px, 0, 0)`,
                      width: `${extendedSkills.length * (cardWidth + gap)}px`,
                      gap: `${gap}px`
                    }}
                    onTouchStart={handleSkillTouchStart}
                    onTouchMove={handleSkillTouchMove}
                    onTouchEnd={handleSkillTouchEnd}
                    onMouseDown={handleSkillMouseDown}
                    onMouseMove={handleSkillMouseMove}
                    onMouseUp={handleSkillMouseUp}
                    onMouseLeave={handleSkillMouseUp}
                  >
                    {extendedSkills.map((skill, index) => {
                      const isActive = index === activeSkillDot;
                      const cardClass = `w-[280px] h-full rounded-xl border p-4 shadow-sm flex flex-col justify-between glow-card flex-shrink-0 transition-all duration-300 ${
                        isActive
                           ? 'scale-100 opacity-100 blur-none'
                           : 'scale-90 opacity-40 blur-[1px]'
                       } ${
                         skill.isFeatured
                           ? 'bg-white dark:bg-slate-900 border-blue-500 dark:border-blue-500 shadow-md shadow-blue-500/5'
                           : 'bg-white dark:bg-slate-900 border-blue-100 dark:border-slate-800 text-slate-800 dark:text-slate-100'
                       }`;

                      return (
                        <div
                          key={index}
                          className={cardClass}
                          onMouseMove={handleCardMouseMove}
                        >
                          <div>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-850 shadow-sm flex items-center justify-center flex-shrink-0">
                                {skill.icon}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <h3 className="text-xs font-bold text-slate-900 dark:text-white font-outfit truncate">
                                    {skill.title}
                                  </h3>
                                  {skill.isFeatured && (
                                    <span className="bg-blue-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0">
                                      Featured
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                                  {skill.subtitle}
                                </p>
                              </div>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mt-4 max-h-[125px] overflow-y-auto no-scrollbar">
                              {skill.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className={`${
                                    skill.isFeatured
                                      ? 'bg-blue-600 text-white border border-blue-400'
                                      : 'bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                                  } text-[9px] font-semibold px-2.5 py-1 rounded-full shadow-xs`}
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

                {/* Slider Indicator Dots */}
                <div className="flex justify-center gap-1.5 mt-3">
                  {skillsData.map((_, i) => {
                    const realActiveIndex = (activeSkillDot - 2 + 7) % 7;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => goToSkillPage(i + 2)}
                        className={`h-1.5 rounded-full transition-all ${
                          realActiveIndex === i ? 'w-4 bg-blue-600' : 'w-1.5 bg-slate-300 dark:bg-slate-700'
                        }`}
                        aria-label={`Go to skill ${i + 1}`}
                      />
                    );
                  })}
                </div>
              </>
            );
          })()}
        </section>

        {/* Key Projects Section */}
        <section id="mobile-projects" className="space-y-5 scroll-mt-20">
          <div className="px-1 space-y-1">
            <ScrollFloat
              scrollStart="top bottom-=50px"
              scrollEnd="bottom center+=100px"
              stagger={0.03}
              textClassName="text-2xl font-bold text-slate-900 dark:text-white font-outfit"
            >
              Key Projects
            </ScrollFloat>
          </div>

          <div className="space-y-5">
            {/* Project 1 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850 overflow-hidden shadow-sm reveal-on-scroll">
              <div className="h-44 bg-slate-100 dark:bg-slate-950 relative">
                <img
                  src="/project_hris.png"
                  alt="Human Resource Information System, - Temprina"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-1.5">
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">POSTGRESQL</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">BLADE</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">PHP</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">Human Resource Information System, - Temprina</h3>
                  <span className="text-slate-400 dark:text-slate-500 font-mono text-[10px] font-semibold flex-shrink-0 ml-2">2026</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Implemented a feature for klaim health insurance reportation, for 1000+ employees.
                </p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850 overflow-hidden shadow-sm reveal-on-scroll">
              <div className="h-44 bg-slate-100 dark:bg-slate-950 relative">
                <img
                  src="/project_zero_trust.png"
                  alt="Fotocopy Sekitar"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-1.5">
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">FLUTTER</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">NODE.JS</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">FIRESTORE</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">Fotocopy Sekitar</h3>
                  <span className="text-slate-400 dark:text-slate-500 font-mono text-[10px] font-semibold flex-shrink-0 ml-2">2026</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  A Flutter & Node.js (Express + Firestore) based directory and route navigation application to find the nearest printing and photocopying services around the campus area in real-time.
                </p>
              </div>
            </div>

            {/* Project 3 - HRIS MSC */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850 overflow-hidden shadow-sm reveal-on-scroll">
              <div className="h-44 bg-black relative">
                <img
                  src="/project_hris_msc.jpg"
                  alt="Human Resource Information System - MSC"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-1.5">
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">POSTGRESQL</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">BLADE</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">PHP</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">Human Resource Information System - MSC</h3>
                  <span className="text-slate-400 dark:text-slate-500 font-mono text-[10px] font-semibold flex-shrink-0 ml-2">2026</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Developed printout and data filtering features to streamline HR reporting, employee lookup, and overtime recap workflows.
                </p>
              </div>
            </div>

            {/* Project 4 - HRIS BBS */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850 overflow-hidden shadow-sm reveal-on-scroll">
              <div className="h-44 bg-black relative">
                <img
                  src="/project_hris_bbs.png"
                  alt="Human Resource Information System - BBS"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-1.5">
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">POSTGRESQL</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">BLADE</span>
                  <span className="bg-slate-950 text-white text-[8px] font-bold px-2 py-0.5 rounded">PHP</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">Human Resource Information System - BBS</h3>
                  <span className="text-slate-400 dark:text-slate-500 font-mono text-[10px] font-semibold flex-shrink-0 ml-2">2026</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Developed payroll calculation and approval workflows for leave and overtime submissions, including salary and overtime payroll processing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="mobile-experience" className="space-y-5 scroll-mt-20">
          <div className="px-1 space-y-1">
            <ScrollFloat
              scrollStart="top bottom-=50px"
              scrollEnd="bottom center+=100px"
              stagger={0.03}
              textClassName="text-2xl font-bold text-slate-900 dark:text-white font-outfit"
            >
              Experience
            </ScrollFloat>
          </div>

          {/* Timeline */}
          <div className="relative pl-6 space-y-6 border-l-2 border-slate-100 dark:border-slate-800 ml-2">
            {/* Item 1 */}
            <div className="relative space-y-1.5 reveal-on-scroll">
              <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-blue-600 border border-white dark:border-slate-950 ring-4 ring-blue-50 dark:ring-blue-950/40" />
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 font-mono tracking-wider">
                June,2026 - PRESENT
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Full Stack developer , ERP & HRIS Architect</h3>
              <p className="text-[11px] font-semibold text-slate-450 dark:text-slate-500">Quantum Leap | Rungkut Asri , Surabaya</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                Designing Business process for major company such as temprina with 1000+ users and multiple branches, maintain and manage their ERP, while onboarding new clients, developing new features, and providing technical support to users.
              </p>
            </div>

          </div>
        </section>

        {/* 3D Gallery Section */}
        <section id="mobile-interactive-dome" className="space-y-4 reveal-on-scroll scroll-mt-20">
          <div className="text-center space-y-1">
            <span className="inline-block bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50 px-3.5 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase">
              3D Interactive Dome
            </span>
            <ScrollFloat
              scrollStart="top bottom-=50px"
              scrollEnd="bottom center+=100px"
              stagger={0.03}
              textClassName="text-2xl font-bold text-slate-900 dark:text-white font-outfit mt-2"
            >
              Interactive Portfolio Gallery
            </ScrollFloat>
            <p className="text-slate-500 dark:text-slate-400 text-xs max-w-md mx-auto leading-relaxed px-2">
              Drag left, right, up, or down to explore a panoramic 3D dome showcase of my certifications, projects, and workspaces. Click on any tile to enlarge it.
            </p>
          </div>
          <div className="w-full h-[360px] rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-[#0e0c15] relative shadow-inner">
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
              fit={0.65}
              maxVerticalRotationDeg={12}
              segments={20}
              dragDampening={3}
              grayscale={false}
              overlayBlurColor="#0e0c15"
              openedImageWidth="90vw"
              openedImageHeight="240px"
            />
          </div>
        </section>

        {/* Certifications Section */}
        <section id="mobile-album" className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200/40 dark:border-slate-850 scroll-mt-20 space-y-6 reveal-on-scroll">
          <div className="text-center space-y-1">
            <span className="inline-block bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase">
              Certifications
            </span>
            <ScrollFloat
              scrollStart="top bottom-=50px"
              scrollEnd="bottom center+=100px"
              stagger={0.03}
              textClassName="text-xl font-bold text-slate-900 dark:text-white font-outfit mt-2"
            >
              Credential Showcase
            </ScrollFloat>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
              Swipe cards left or right to browse my certificates.
            </p>
          </div>

          {/* Stacked Cards Area */}
          <div className="flex justify-center items-center h-[240px] relative select-none">
            <div className="relative w-[280px] h-[190px] mb-4">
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
                    translateX = dismissDirection === 'right' ? 300 : -300;
                    rotate = dismissDirection === 'right' ? 15 : -15;
                    opacity = 0;
                  }
                } else if (isSecond) {
                  if (dismissDirection || photoDragStart !== null) {
                    const progress = photoDragStart !== null ? Math.min(Math.abs(photoDragOffset) / 80, 1) : 1;
                    scale = 0.95 + 0.05 * progress;
                    translateY = 12 - 12 * progress;
                    opacity = 0.85 + 0.15 * progress;
                  } else {
                    scale = 0.95;
                    translateY = 12;
                    opacity = 0.85;
                  }
                } else if (isThird) {
                  if (dismissDirection || photoDragStart !== null) {
                    const progress = photoDragStart !== null ? Math.min(Math.abs(photoDragOffset) / 80, 1) : 1;
                    scale = 0.9 + 0.05 * progress;
                    translateY = 24 - 12 * progress;
                    opacity = 0.5 + 0.35 * progress;
                  } else {
                    scale = 0.9;
                    translateY = 24;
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
                    className={`absolute w-full h-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg transition-all duration-300 touch-pan-y ${
                      isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
                    onTouchStart={isTop ? handlePhotoTouchStart : undefined}
                    onTouchMove={isTop ? handlePhotoTouchMove : undefined}
                    onTouchEnd={isTop ? handlePhotoTouchEnd : undefined}
                    onMouseDown={isTop ? handlePhotoMouseDown : undefined}
                    onMouseMove={isTop ? handlePhotoMouseMove : undefined}
                    onMouseUp={isTop ? handlePhotoMouseUp : undefined}
                    onMouseLeave={isTop ? handlePhotoMouseUp : undefined}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Card Text */}
          <div className="bg-[#f8fafe] dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded-xl p-4 shadow-sm min-h-[110px] flex flex-col justify-between items-center text-center transition-all duration-300">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white font-outfit">
                {albumPhotos[0].title}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-1 leading-relaxed">
                {albumPhotos[0].desc}
              </p>
            </div>
            <div className="flex gap-3.5 mt-3">
              {(albumPhotos[0] as any).pdfUrl && (
                <a
                  href={(albumPhotos[0] as any).pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-md transition-colors shadow-sm"
                >
                  View PDF
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              {(albumPhotos[0] as any).verifyUrl && (
                <a
                  href={(albumPhotos[0] as any).verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 text-[10px] font-bold px-3.5 py-1.5 rounded-md transition-colors shadow-sm"
                >
                  Verify Online
                </a>
              )}
            </div>
          </div>

          {/* Controls removed as dragging/swiping is active */}
        </section>

        {/* Get in Touch Section */}
        <section id="mobile-contact" className="bg-[#f0f4f9] dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200/40 dark:border-slate-800 scroll-mt-20 reveal-on-scroll">
          <div className="space-y-1">
            <ScrollFloat
              scrollStart="top bottom-=50px"
              scrollEnd="bottom center+=100px"
              stagger={0.03}
              textClassName="text-2xl font-bold text-slate-900 dark:text-white font-outfit"
            >
              Get in Touch
            </ScrollFloat>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Discussing a project or just saying hello? Drop a line below.
            </p>
          </div>
          {/* Direct Quick Options Toggles */}
          <div className="flex gap-3 mt-5">
            <button
              type="button"
              onClick={() => setContactMode('whatsapp')}
              className={`flex items-center justify-center gap-2 font-bold text-xs py-3.5 rounded-lg shadow-sm transition-all duration-200 uppercase w-full ${
                contactMode === 'whatsapp'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.511 0 9.998-4.486 10-9.997.001-2.67-1.03-5.18-2.903-7.051C16.49 1.684 13.979.651 11.999.65 6.491.65 2.007 5.132 2.003 10.64c-.001 1.765.485 3.49 1.408 5.013l-.927 3.39 3.484-.914zM18.23 15.65c-.3-.15-1.78-.88-2.06-.98-.28-.1-.49-.15-.69.15-.2.3-.78.98-.96 1.18-.18.2-.36.23-.66.08-1.59-.8-2.58-1.43-3.57-3.13-.26-.45-.26-.88-.08-1.06.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.6-.09-.15-.69-1.66-.95-2.28-.25-.61-.51-.52-.69-.53-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.4-.29.32-1.1.98-1.1 2.4 0 1.42 1.03 2.8 1.17 2.99.14.19 2.03 3.1 4.92 4.35.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.56-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.08-.12-.29-.2-.59-.35z"/>
              </svg>
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => setContactMode('email')}
              className={`flex items-center justify-center gap-2 font-bold text-xs py-3.5 rounded-lg shadow-sm transition-all duration-200 uppercase w-full ${
                contactMode === 'email'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-currentColor" viewBox="0 0 24 24">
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

          <form onSubmit={handleSubmit} className="space-y-4 mt-5">
            {contactMode === 'email' ? (
              <>
                  <div className="space-y-1">
                    <label htmlFor="mobileName" className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Name</label>
                    <input
                      type="text"
                      id="mobileName"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-3.5 py-3 text-xs focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:text-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="mobileEmail" className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Email</label>
                    <input
                      type="email"
                      id="mobileEmail"
                      placeholder="john@example.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-3.5 py-3 text-xs focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:text-white transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="mobileMessage" className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Message</label>
                    <textarea
                      id="mobileMessage"
                      rows={3}
                      placeholder="How can I help you?"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-3.5 py-3 text-xs focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:text-white transition-colors resize-none"
                    />
                  </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs tracking-wider py-3.5 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors uppercase pt-4"
                >
                  Send Message
                  <svg className="w-3 h-3 text-white dark:text-slate-950 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <label htmlFor="mobileWhatsappMessage" className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">WhatsApp Message</label>
                  <textarea
                    id="mobileWhatsappMessage"
                    rows={5}
                    placeholder="Type your WhatsApp message here..."
                    required
                    value={whatsappMessage}
                    onChange={(e) => setWhatsappMessage(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-lg px-3.5 py-3 text-xs focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:text-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs tracking-wider py-3.5 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors uppercase pt-4"
                >
                  Send via WhatsApp
                  <svg className="w-3 h-3 fill-current text-white dark:text-slate-950" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.511 0 9.998-4.486 10-9.997.001-2.67-1.03-5.18-2.903-7.051C16.49 1.684 13.979.651 11.999.65 6.491.65 2.007 5.132 2.003 10.64c-.001 1.765.485 3.49 1.408 5.013l-.927 3.39 3.484-.914zM18.23 15.65c-.3-.15-1.78-.88-2.06-.98-.28-.1-.49-.15-.69.15-.2.3-.78.98-.96 1.18-.18.2-.36.23-.66.08-1.59-.8-2.58-1.43-3.57-3.13-.26-.45-.26-.88-.08-1.06.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.6-.09-.15-.69-1.66-.95-2.28-.25-.61-.51-.52-.69-.53-.18-.01-.39-.01-.6-.01-.21 0-.55.08-.84.4-.29.32-1.1.98-1.1 2.4 0 1.42 1.03 2.8 1.17 2.99.14.19 2.03 3.1 4.92 4.35.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.56-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.08-.12-.29-.2-.59-.35z"/>
                  </svg>
                </button>
              </>
            )}
          </form>
        </section>

      </main>

      {/* Mobile Footer */}
      <footer className="border-t border-slate-200/60 dark:border-slate-900 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm pt-8 pb-32 text-center px-4 mt-12 space-y-4 transition-colors duration-300">
        {/* Social Media Links */}
        <div className="flex items-center justify-center gap-3">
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
              className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 active:scale-95 transition-all shadow-sm"
            >
              {item.icon}
            </a>
          ))}
        </div>

        <div className="space-y-1">
          <span className="font-extrabold text-xs tracking-tight text-slate-900 dark:text-white font-outfit">Duta</span>
          <p className="text-[10px] text-slate-400 dark:text-slate-550 leading-normal">
            &copy; 2026 IT Professional Portfolio. Built with Precision.
          </p>
        </div>
      </footer>
      {/* Floating Navigation Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[380px] bg-white/90 dark:bg-slate-950/90 border border-slate-200/80 dark:border-slate-800/80 rounded-full px-3 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-lg flex items-center justify-around transition-all duration-300">
        {[
          { id: 'mobile-about', label: 'About', icon: <NavUserIcon /> },
          { id: 'mobile-skills', label: 'Skills', icon: <NavTerminalIcon /> },
          { id: 'mobile-projects', label: 'Projects', icon: <NavRocketIcon /> },
          { id: 'mobile-experience', label: 'Experience', icon: <NavJourneyIcon /> },
          { id: 'mobile-album', label: 'Certs', icon: <NavGalleryIcon /> },
          { id: 'mobile-contact', label: 'Contact', icon: <NavMailIcon /> }
        ].map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(item.id);
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                  setActiveSection(item.id);
                }
              }}
              className="relative flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300"
              aria-label={item.label}
            >
              {isActive ? (
                <>
                  {/* Glowing active backdrop */}
                  <span className="absolute inset-0 bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-200/60 dark:border-indigo-900/60 rounded-full shadow-[0_0_12px_rgba(165,180,252,0.4)] dark:shadow-[0_0_12px_rgba(99,102,241,0.25)] transition-all duration-300 scale-105" />
                  <span className="relative z-10 text-indigo-600 dark:text-indigo-400 scale-105 transition-transform duration-300">
                    {item.icon}
                  </span>
                </>
              ) : (
                <span className="relative z-10 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors duration-200">
                  {item.icon}
                </span>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default MobileView;
