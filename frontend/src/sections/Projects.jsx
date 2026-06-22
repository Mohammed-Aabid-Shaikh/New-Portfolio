import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ArrowLeft, CheckCircle2, Grid } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

import ljivImg from '../assets/projects/ljiv.png';
import miCreatorsImg from '../assets/projects/micreators.png';
import courseraImg from '../assets/projects/corsera.png';
import playoImg from '../assets/projects/playo.png';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  // Prevent body scroll when any modal is open
  useEffect(() => {
    if (selectedProject || showAllProjects) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject, showAllProjects]);

  const projects = [
    {
      title: 'LJ Innovation Village',
      initials: 'LJ',
      desc: 'A comprehensive platform for student registration, ID card generation, certificate generation, and stall management.',
      longDesc: 'LJ Innovation Village is a robust, full-stack platform designed to streamline large-scale academic events. It handles complex workflows including multi-role user registration, dynamic stall allocation, automated QR-code based ID card generation, and bulk certificate issuance. Built with a focus on scalability and security, this system drastically reduced administrative overhead during university events.',
      features: ['Automated PDF Certificate Generation', 'QR Code ID Cards', 'Role-based Dashboards', 'Stall Booking System'],
      tags: ['Django', 'Full Stack', 'Live Project'],
      status: 'Live',
      link: 'https://www.ljinnovationvillage.in/',
      image: ljivImg
    },
    {
      title: 'MI Creators',
      initials: 'MI',
      desc: 'A professional business website featuring responsive design, lead generation, and an elegant service showcase.',
      longDesc: 'MI Creators is a premium business portfolio and lead-generation website built for a creative agency. The project focuses heavily on modern UX/UI principles, featuring smooth animations, a responsive grid layout, and an optimized contact flow. The backend handles inquiry routing and analytics tracking to maximize client conversions.',
      features: ['High-Performance Animations', 'Lead Generation Forms', 'SEO Optimized Architecture', 'Responsive Design'],
      tags: ['Full Stack', 'Business Website'],
      status: 'Live',
      link: 'https://micreators.in/',
      image: miCreatorsImg
    },
    {
      title: 'Self Attendance App',
      initials: 'SA',
      desc: 'An Android application with Firebase integration for tracking attendance, supporting CRUD operations and PDF reports.',
      longDesc: 'The Self Attendance App is a mobile solution designed to give users complete control over tracking their daily presence. Leveraging Firebase for real-time data synchronization, the app allows users to log attendance, view historical data through interactive charts, and generate detailed monthly PDF reports directly from their device.',
      features: ['Real-time Firebase Sync', 'Interactive Data Visualizations', 'PDF Report Export', 'Offline Capabilities'],
      tags: ['Android', 'Firebase'],
      status: 'Completed',
      link: '#'
    },
    {
      title: 'Coursera Clone',
      initials: 'CC',
      desc: 'An e-learning platform with course management, user authentication, and a customized learning dashboard.',
      longDesc: 'This e-learning platform is a functional clone of Coursera, featuring a robust backend for content management and a sleek frontend for student consumption. Instructors can create modules, upload video content, and design quizzes, while students benefit from progress tracking, a personalized dashboard, and secure payment integration mockups.',
      features: ['Video Streaming Integration', 'Student Progress Tracking', 'Instructor Dashboard', 'Secure Authentication'],
      tags: ['Django', 'Learning Platform'],
      status: 'Completed',
      link: '#',
      image: courseraImg
    },
    {
      title: 'Playo - Sports & Activities Booking Platform',
      initials: 'PL',
      desc: 'A comprehensive, premium sports and fitness platform built on the MERN stack. It empowers users to book sports venues, find playing partners, organize matches, and manage their athletic profile.',
      longDesc: 'Playo is a comprehensive, premium sports and fitness platform built on the MERN stack. It empowers users to book sports venues, find playing partners, organize matches, and manage their athletic profile. This project features a high-fidelity, highly interactive frontend with smooth animations and a robust, scalable backend with real-time capabilities.',
      features: ['Modern Authentication', 'Real-time Chat & Notifications', 'Role-based Access', 'Dynamic Booking', 'Payment Integration', 'Social Partner System', 'Leaderboards', 'User Management', 'Analytics & System Overview'],
      tags: ['MERN', 'Full Stack'],
      status: 'Completed',
      link: '#',
      image: playoImg
    },
    {
      title: 'PLAYO Application',
      initials: 'PA',
      desc: 'A cross-platform sports & activities mobile application.',
      longDesc: 'PLAYO Application is a cross-platform, premium sports and fitness platform built with React Native. It empowers users to book sports venues, find playing partners, organize matches, and manage their athletic profile. This project features a high-fidelity, highly interactive frontend with smooth animations and a robust, scalable backend with real-time capabilities.',
      features: ['User Authentication', 'Role-based Access', 'Dynamic Booking', 'Payment Integration', 'Social Partner System', 'Leaderboards', 'User Management', 'Analytics & System Overview'],
      tags: ['React Native', 'Express.js', 'Node.js', 'MongoDB'],
      status: 'Completed',
      link: '#'
    }
  ];

  // Component to render a single project card to avoid repetition
  const ProjectCard = ({ project, index, inModal = false }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={!inModal ? { opacity: 1, y: 0 } : undefined}
      animate={inModal ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col bg-card border border-border rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
    >
      {/* Abstract Visual Cover */}
      <div className="h-64 md:h-72 bg-muted relative overflow-hidden flex items-center justify-center border-b border-border">
        {/* Wireframe Grid Background */}
        <div
          className="absolute inset-0 transition-opacity duration-700 opacity-20 group-hover:opacity-40 z-0"
          style={{
            backgroundImage: 'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        ></div>

        {/* Image or Initials */}
        {project.image ? (
          <div className="absolute inset-0 z-10 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-background/10 group-hover:bg-transparent transition-colors duration-700"></div>
          </div>
        ) : (
          <h3 className="text-[10rem] md:text-[12rem] font-bold font-heading text-foreground/5 select-none transform group-hover:scale-110 transition-transform duration-700 ease-out z-10 relative">
            {project.initials}
          </h3>
        )}

        {/* Status Badge */}
        {project.status === 'Live' && (
          <div className="absolute top-6 right-6 px-4 py-1.5 bg-foreground text-background text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-2 shadow-lg z-10">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Live
          </div>
        )}
      </div>

      {/* Project Details */}
      <div className="p-8 md:p-10 flex flex-col flex-grow">
        <h4 className="text-3xl font-bold font-heading mb-4 group-hover:text-foreground/80 transition-colors">
          {project.title}
        </h4>
        <p className="text-muted-foreground text-lg mb-8 flex-grow leading-relaxed">
          {project.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs font-bold px-4 py-2 bg-background border border-border rounded-full uppercase tracking-widest text-foreground/80 group-hover:border-foreground/30 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
          <button
            onClick={() => setSelectedProject(project)}
            className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-muted-foreground transition-colors uppercase tracking-widest cursor-pointer"
          >
            <ExternalLink size={18} />
            View Details
          </button>

        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Featured Projects</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A curated selection of my most recent technical projects, showcasing my expertise in full-stack development and business solutions.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Render only first 4 projects on home page */}
          {projects.slice(0, 4).map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => setShowAllProjects(true)}
            className="inline-flex items-center gap-3 px-10 py-5 bg-foreground text-background rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-xl cursor-pointer"
          >
            <Grid size={20} />
            View More Projects
          </button>
        </div>

      </div>

      {/* Full Screen All Projects Modal */}
      <AnimatePresence>
        {showAllProjects && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] bg-background flex flex-col"
          >
            {/* Header Navbar */}
            <div className="flex-none w-full bg-background/80 backdrop-blur-xl border-b border-border z-10 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <button
                onClick={() => setShowAllProjects(false)}
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
              >
                <ArrowLeft size={20} />
                Back to Home
              </button>
              <button
                onClick={() => setShowAllProjects(false)}
                className="p-2 rounded-full hover:bg-muted transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto w-full" data-lenis-prevent>
              <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-24">
                <div className="mb-16">
                  <h2 className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tight">Project Archive</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                    A complete collection of my freelance work, personal projects, and technical experiments.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} inModal={true} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Single Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-background flex flex-col"
          >
            {/* Header Navbar */}
            <div className="flex-none w-full bg-background/80 backdrop-blur-xl border-b border-border z-10 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <button
                onClick={() => setSelectedProject(null)}
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
              >
                <ArrowLeft size={20} />
                Back to Projects
              </button>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full hover:bg-muted transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content Area */}
            <div className="flex-1 overflow-y-auto w-full" data-lenis-prevent>
              <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-24">

                {/* Massive Title Cover */}
                <div className="w-full h-64 md:h-96 bg-muted rounded-3xl border border-border relative overflow-hidden flex items-center justify-center mb-12 group">
                  <div className="absolute inset-0 opacity-20 z-0" style={{ backgroundImage: 'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                  {selectedProject.image ? (
                    <div className="absolute inset-0 z-10">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <h1 className="text-[12rem] md:text-[18rem] font-bold font-heading text-foreground/5 select-none pointer-events-none z-10 relative">
                      {selectedProject.initials}
                    </h1>
                  )}
                </div>

                {/* Title and Action Buttons */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                  <div>
                    <h2 className="text-4xl md:text-6xl font-bold font-heading mb-4 tracking-tight">{selectedProject.title}</h2>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag, i) => (
                        <span key={i} className="text-xs font-bold px-3 py-1 bg-muted border border-border rounded-full uppercase tracking-widest text-foreground/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {selectedProject.link && selectedProject.link !== '#' && (
                      <a href={selectedProject.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-full font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform">
                        <ExternalLink size={18} /> Visit Site
                      </a>
                    )}
                  </div>
                </div>

                <hr className="border-border mb-12" />

                {/* Detailed Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2">
                    <h3 className="text-2xl font-bold font-heading mb-6 uppercase tracking-widest">Project Overview</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                      {selectedProject.longDesc}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold font-heading mb-6 uppercase tracking-widest">Key Features</h3>
                    <ul className="space-y-4">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={20} className="text-foreground mt-0.5 shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
