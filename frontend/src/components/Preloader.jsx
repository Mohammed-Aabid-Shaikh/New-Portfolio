import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import darkLogo from '../assets/logo/Dark-Logo.png';
import lightLogo from '../assets/logo/Light-Logo.png';

const Preloader = ({ setLoading }) => {
  const [progress, setProgress] = useState(0);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial theme to show correct logo
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 12) + 3; // Random increments
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        
        // Wait at 100% before triggering exit
        setTimeout(() => setLoading(false), 600);
      } else {
        setProgress(currentProgress);
      }
    }, 120);
    
    return () => clearInterval(interval);
  }, [setLoading]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background text-foreground"
      initial={{ opacity: 1 }}
      exit={{ 
        y: "-100%", 
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 } 
      }}
    >
      <div className="flex flex-col items-center">
        {/* Logo Animation */}
        <div className="overflow-hidden mb-12 h-28 md:h-40 flex items-center justify-center">
          <motion.img 
            src={isDark ? darkLogo : lightLogo} 
            alt="Logo" 
            className="h-16 md:h-28 object-contain"
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
        </div>
        
        {/* Loading Progress */}
        <motion.div 
          className="flex flex-col items-center w-56 md:w-72"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="w-full h-[2px] bg-border rounded-full overflow-hidden mb-4">
            <motion.div 
              className="h-full bg-foreground"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          </div>
          
          <div className="w-full flex justify-between items-center text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            <span>Loading</span>
            <span>{progress}%</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Preloader;
