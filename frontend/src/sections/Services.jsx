import { motion } from 'framer-motion';
import { Monitor, Smartphone, Briefcase, ArrowUpRight, Zap, Code, LayoutDashboard } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Freelance Services</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Providing tailored digital solutions to help businesses grow, operate efficiently, and establish a powerful online presence.
            </p>
          </div>
          <div className="hidden md:block">
             <motion.div 
               animate={{ rotate: 360 }} 
               transition={{ duration: 15, repeat: Infinity, ease: "linear" }} 
               className="w-24 h-24 border border-dashed border-foreground/30 rounded-full flex items-center justify-center opacity-70"
             >
                <ArrowUpRight size={32} className="text-muted-foreground" />
             </motion.div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Service 1: Website Development */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-1 lg:col-span-2 bg-card border border-border p-8 md:p-10 rounded-3xl hover:shadow-xl transition-all duration-300 group overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-700 pointer-events-none">
               <Monitor size={250} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-foreground text-background rounded-2xl flex items-center justify-center mb-8 shadow-lg transform group-hover:-translate-y-1 transition-transform">
                  <LayoutDashboard size={32} />
                </div>
                <h3 className="text-3xl font-bold font-heading mb-4">Website Development</h3>
                <p className="text-muted-foreground text-lg mb-10 max-w-md">
                  Crafting highly responsive, fast, and conversion-focused websites that elevate your brand and engage your audience effectively.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-auto">
                {['Business Websites', 'Landing Pages', 'Portfolio Websites', 'E-commerce'].map((item, i) => (
                  <span key={i} className="px-4 py-2 bg-muted text-sm font-semibold rounded-full border border-border group-hover:border-foreground/30 transition-colors">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Service 2: Web Applications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-1 bg-foreground text-background border border-foreground p-8 md:p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden relative"
          >
            <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:-rotate-12 duration-700 pointer-events-none">
               <Smartphone size={250} />
            </div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-16 h-16 bg-background/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 transform group-hover:-translate-y-1 transition-transform">
                <Code size={32} />
              </div>
              <h3 className="text-3xl font-bold font-heading mb-4">Web Applications</h3>
              <p className="text-background/70 text-lg mb-10 flex-grow">
                Building complex, scalable, and secure full-stack web applications tailored to your specific business logic.
              </p>
              <ul className="space-y-4">
                {['ERP Systems', 'Management Systems', 'Custom Dashboards'].map((item, i) => (
                  <li key={i} className="flex items-center text-background/90 font-medium">
                    <span className="w-2 h-2 bg-background rounded-full mr-4 shrink-0 shadow-[0_0_8px_rgba(255,255,255,0.8)]"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Service 3: Business Automation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-1 lg:col-span-3 bg-card border border-border p-8 md:p-10 rounded-3xl hover:shadow-xl transition-all duration-300 group overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-12"
          >
             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity transform group-hover:scale-150 duration-1000 pointer-events-none">
               <Briefcase size={500} />
            </div>
            
            <div className="relative z-10 max-w-xl w-full">
              <div className="w-16 h-16 bg-muted border border-border rounded-2xl flex items-center justify-center mb-8 transform group-hover:-translate-y-1 transition-transform">
                <Zap size={32} className="text-foreground" />
              </div>
              <h3 className="text-3xl font-bold font-heading mb-4">Business Automation</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Streamline your operations and eliminate repetitive tasks. I develop custom workflow solutions using Microsoft Power Apps and Power Automate to boost your productivity.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Power Apps', 'Power Automate', 'Workflow Automation', 'Business Logic'].map((item, i) => (
                  <span key={i} className="px-4 py-2 bg-background text-sm font-semibold rounded-full border border-border shadow-sm group-hover:border-foreground/30 transition-colors">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative Automation UI Elements */}
            <div className="relative z-10 w-full md:w-auto shrink-0 mt-8 md:mt-0">
               <div className="hidden md:flex flex-col gap-5">
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }} 
                    whileInView={{ x: 0, opacity: 1 }} 
                    transition={{ delay: 0.4 }} 
                    className="w-72 h-14 bg-muted rounded-xl border border-border flex items-center px-5"
                  >
                     <div className="w-4 h-4 rounded-full bg-foreground/20 mr-4 animate-pulse"></div>
                     <div className="h-2 w-32 bg-foreground/10 rounded-full"></div>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }} 
                    whileInView={{ x: 0, opacity: 1 }} 
                    transition={{ delay: 0.5 }} 
                    className="w-64 h-14 bg-muted rounded-xl border border-border flex items-center px-5 ml-8"
                  >
                     <div className="w-4 h-4 rounded-full bg-foreground/40 mr-4"></div>
                     <div className="h-2 w-24 bg-foreground/20 rounded-full"></div>
                  </motion.div>

                  <motion.div 
                    initial={{ x: 20, opacity: 0 }} 
                    whileInView={{ x: 0, opacity: 1 }} 
                    transition={{ delay: 0.6 }} 
                    className="w-72 h-14 bg-foreground rounded-xl shadow-lg flex items-center px-5 mt-2"
                  >
                     <div className="w-4 h-4 rounded-full bg-background shadow-[0_0_10px_rgba(255,255,255,0.5)] mr-4"></div>
                     <div className="h-2 w-28 bg-background/50 rounded-full"></div>
                  </motion.div>
               </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
