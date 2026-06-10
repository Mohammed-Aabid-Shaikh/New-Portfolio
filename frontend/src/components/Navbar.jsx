import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, Download } from 'lucide-react';
import darkLogo from '../assets/logo/Dark-Logo.png';
import lightLogo from '../assets/logo/Light-Logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Theme setup
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }

    // Scroll listener for floating effect
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' }
  ];

  return (
    <header className="fixed top-0 w-full z-50 px-4 sm:px-6 lg:px-8 transition-all duration-300 mt-4 lg:mt-6">
      <div className={`max-w-6xl mx-auto transition-all duration-500 rounded-full border ${scrolled ? 'bg-background/80 backdrop-blur-xl border-border shadow-lg py-1' : 'bg-transparent border-transparent py-2'}`}>
        <div className="flex justify-between items-center h-14 lg:h-16 px-6 lg:px-8">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center py-1">
            <a href="#home" className="flex items-center hover:opacity-80 transition-opacity">
              <img
                src={isDark ? darkLogo : lightLogo}
                alt="Aabid"
                className="h-6 sm:h-7 lg:h-8 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-foreground/70 hover:text-foreground text-[11px] lg:text-xs font-bold uppercase tracking-[0.15em] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-foreground transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-foreground text-background px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] hover:scale-105 transition-transform shadow-md"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-foreground/70 hover:text-foreground transition-colors"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-foreground/70 hover:text-foreground transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-[88px] left-4 right-4 bg-background/95 backdrop-blur-xl border border-border rounded-3xl shadow-2xl overflow-hidden p-6 origin-top"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-4 text-sm font-bold uppercase tracking-[0.15em] text-foreground/80 hover:text-foreground hover:bg-muted rounded-2xl transition-colors text-center"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-border/50">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-4 text-sm font-bold uppercase tracking-[0.15em] bg-foreground text-background rounded-2xl"
                >
                  Let's Talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
