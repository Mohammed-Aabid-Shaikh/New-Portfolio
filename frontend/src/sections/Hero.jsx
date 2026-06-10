import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)', backgroundSize: '4rem 4rem' }}></div>
        <div className="absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black_80%)]"></div>
      </div>

      {/* Abstract Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-foreground/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-border bg-background/80 backdrop-blur-md shadow-sm text-xs md:text-sm font-bold tracking-[0.2em] uppercase">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Available for new opportunities
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-12 w-full"
        >
          <h1 className="text-5xl sm:text-[6rem] md:text-[8rem] lg:text-[10rem] font-bold font-heading tracking-tighter leading-[0.85] uppercase">
            Full Stack <br />
            <span className="text-muted-foreground italic font-serif lowercase tracking-normal text-[3rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9.5rem] block mt-2 md:mt-4">
              developer
            </span>
          </h1>
        </motion.div>

        <motion.p 
          className="text-lg md:text-2xl text-muted-foreground mb-16 max-w-2xl mx-auto leading-relaxed font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          I'm <strong className="text-foreground">Mohammed Aabid Shaikh</strong>. I architect and build scalable web applications, business automation solutions, and premium digital experiences.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a 
            href="#projects" 
            className="group flex items-center justify-center gap-3 bg-foreground text-background px-10 py-4 rounded-full font-bold uppercase tracking-[0.15em] hover:scale-105 transition-transform duration-300 text-sm shadow-xl"
          >
            Explore Work
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#contact" 
            className="flex items-center justify-center bg-background text-foreground border border-border px-10 py-4 rounded-full font-bold uppercase tracking-[0.15em] hover:bg-muted hover:border-foreground/30 transition-all duration-300 text-sm"
          >
            Hire Me
          </a>
        </motion.div>

        {/* Stats Bar */}
        <motion.div 
          className="w-full grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-4 pt-12 border-t border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex flex-col items-center">
            <h3 className="text-4xl md:text-5xl font-bold font-heading mb-2">2+</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">Years Exp.</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-4xl md:text-5xl font-bold font-heading mb-2">10+</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">Projects</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-4xl md:text-5xl font-bold font-heading mb-2">FS</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">Specialist</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-4xl md:text-5xl font-bold font-heading mb-2">MCA</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">Education</p>
          </div>
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </motion.div>

    </section>
  );
};

export default Hero;
