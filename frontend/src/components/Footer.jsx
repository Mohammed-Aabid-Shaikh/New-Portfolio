import { Mail, ArrowUp, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import darkLogo from '../assets/logo/Dark-Logo.png';
import lightLogo from '../assets/logo/Light-Logo.png';
import { useState, useEffect } from 'react';

const Footer = () => {

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initial check on mount
    setIsDark(document.documentElement.classList.contains('dark'));

    // Observe changes to the 'dark' class on the html element
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground text-background pt-32 pb-12 mt-32 rounded-t-[3rem] md:rounded-t-[5rem] overflow-hidden relative">

      {/* Decorative large glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-background/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Massive CTA */}
        <div className="flex flex-col items-center text-center mb-32">
          <h2 className="text-[14vw] md:text-[11vw] font-bold font-heading leading-none tracking-tighter uppercase mb-10 text-background select-none">
            Let's Talk
          </h2>
          <a
            href="#contact"
            className="group inline-flex items-center gap-4 bg-background text-foreground px-10 md:px-12 py-5 md:py-6 rounded-full text-lg md:text-xl font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform duration-500 shadow-2xl"
          >
            Start a Project
            <ArrowUpRight size={24} className="group-hover:rotate-45 transition-transform duration-500" />
          </a>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-8 mb-20 border-t border-background/20 pt-20">

          <div className="col-span-1 lg:col-span-2">
            <a href="#home" className="inline-block mb-8 hover:opacity-80 transition-opacity">
              <img
                src={isDark ? lightLogo : darkLogo}
                alt="Aabid"
                loading="lazy"
                className="h-10 lg:h-12 w-auto object-contain"
              />
            </a>
            <p className="text-background/70 max-w-md mb-10 text-lg leading-relaxed">
              Full Stack Developer specializing in scalable web applications, business automation solutions, and premium digital products.
            </p>
            <div className="flex space-x-6">
              <a href="https://github.com/Mohammed-Aabid-Shaikh" target="_blank" rel="noreferrer" className="text-background/50 hover:text-background transition-colors transform hover:-translate-y-1 duration-300" aria-label="GitHub">
                <FaGithub size={28} />
              </a>
              <a href="https://linkedin.com/in/mohammed-aabid-shaikh" target="_blank" rel="noreferrer" className="text-background/50 hover:text-background transition-colors transform hover:-translate-y-1 duration-300" aria-label="LinkedIn">
                <FaLinkedin size={28} />
              </a>
              <a href="mailto:shaikhmohammedaabid@gmail.com" className="text-background/50 hover:text-background transition-colors transform hover:-translate-y-1 duration-300" aria-label="Email">
                <Mail size={28} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-xl mb-8 tracking-widest uppercase text-background/50">Navigation</h3>
            <ul className="space-y-5">
              {['Home', 'About', 'Skills', 'Experience', 'Projects'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-lg text-background/80 hover:text-background transition-colors relative group inline-flex">
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-background transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-xl mb-8 tracking-widest uppercase text-background/50">Services</h3>
            <ul className="space-y-5">
              {['Website Development', 'Web Applications', 'Business Automation'].map(item => (
                <li key={item} className="text-lg text-background/80 hover:text-background transition-colors cursor-default">
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-background/50 text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-center md:text-left">
            &copy; {new Date().getFullYear()} Mohammed Aabid Shaikh. All Rights Reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center justify-center w-16 h-16 rounded-full bg-background/10 hover:bg-background text-background hover:text-foreground transition-all duration-500 backdrop-blur-md border border-background/20"
            aria-label="Back to top"
          >
            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
