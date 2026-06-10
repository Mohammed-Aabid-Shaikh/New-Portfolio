import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Library, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-muted/20 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Academic Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My formal education and academic qualifications that built my foundation in software engineering.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* MCA Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative bg-card border border-border p-8 md:p-10 rounded-3xl overflow-hidden hover:shadow-xl hover:border-foreground/30 transition-all duration-500 flex flex-col h-full"
          >
            {/* Corner Graphic */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-foreground/[0.03] rounded-bl-full -mr-10 -mt-10 transition-transform duration-700 group-hover:scale-110 pointer-events-none"></div>
            <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
              <BookOpen size={120} />
            </div>
            
            <div className="flex justify-between items-start mb-16 relative z-10">
              <div className="p-4 bg-foreground text-background rounded-2xl shadow-lg transform group-hover:-translate-y-1 transition-transform duration-500">
                <GraduationCap size={32} />
              </div>
              <span className="px-4 py-2 bg-background border border-border shadow-sm text-foreground text-sm font-bold tracking-wide rounded-full uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Pursuing
              </span>
            </div>

            <div className="relative z-10 mt-auto">
              <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-3 flex items-center gap-2">
                2025 &mdash; Present
              </p>
              <h3 className="text-3xl font-bold font-heading mb-4 leading-tight group-hover:text-foreground/80 transition-colors">
                Master of Computer Application
              </h3>
              <div className="flex items-center gap-3 text-lg text-foreground font-medium pt-6 border-t border-border/50 mt-6">
                <div className="p-2 bg-muted rounded-lg">
                  <Library size={20} className="text-muted-foreground" />
                </div>
                LJ University
              </div>
            </div>
          </motion.div>

          {/* BCA Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative bg-card border border-border p-8 md:p-10 rounded-3xl overflow-hidden hover:shadow-xl hover:border-foreground/30 transition-all duration-500 flex flex-col h-full"
          >
            {/* Corner Graphic */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-foreground/[0.03] rounded-bl-full -mr-10 -mt-10 transition-transform duration-700 group-hover:scale-110 pointer-events-none"></div>
            <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
              <Award size={120} />
            </div>
            
            <div className="flex justify-between items-start mb-16 relative z-10">
              <div className="p-4 bg-muted text-foreground border border-border rounded-2xl transform group-hover:-translate-y-1 transition-transform duration-500">
                <GraduationCap size={32} />
              </div>
              <span className="px-4 py-2 bg-muted text-muted-foreground text-sm font-bold tracking-wide rounded-full uppercase">
                Graduated 2025
              </span>
            </div>

            <div className="relative z-10 mt-auto">
              <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-3 flex items-center gap-2">
                2022 &mdash; 2025
              </p>
              <h3 className="text-3xl font-bold font-heading mb-4 leading-tight group-hover:text-foreground/80 transition-colors">
                Bachelor of Computer Application
              </h3>
              <div className="flex items-center gap-3 text-lg text-foreground font-medium pt-6 border-t border-border/50 mt-6">
                <div className="p-2 bg-muted rounded-lg">
                  <Library size={20} className="text-muted-foreground" />
                </div>
                LJ University
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Education;
