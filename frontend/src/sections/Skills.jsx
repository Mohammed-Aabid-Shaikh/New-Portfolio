import { motion } from 'framer-motion';
import { Layout, Server, Smartphone, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: 'Frontend Development',
      icon: <Layout size={28} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS']
    },
    {
      title: 'Backend Engineering',
      icon: <Server size={28} />,
      skills: ['Django', 'Laravel', 'PHP', 'Python']
    },
    {
      title: 'Mobile App Dev',
      icon: <Smartphone size={28} />,
      skills: ['Android Studio', 'Firebase']
    },
    {
      title: 'Database Architecture',
      icon: <Database size={28} />,
      skills: ['MySQL', 'MongoDB']
    },
    {
      title: 'Tools & Automation',
      icon: <Wrench size={28} />,
      skills: ['Git', 'GitHub', 'VS Code', 'Power Apps', 'Power Automate']
    }
  ];

  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Sticky Left Column */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight">
                Technical <br className="hidden lg:block" />
                <span className="text-muted-foreground">Expertise</span>
              </h2>
              <div className="w-20 h-1 bg-foreground mb-8"></div>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
                A comprehensive overview of the core technologies, powerful tools, and versatile platforms I use to architect modern, scalable digital solutions.
              </p>
            </motion.div>
          </div>

          {/* Scrolling Right Column */}
          <div className="lg:w-2/3 space-y-8 w-full relative z-0">
            {categories.map((category, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-border p-8 md:p-12 rounded-3xl group hover:border-foreground/30 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                {/* Subtle Background Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/[0.02] group-hover:bg-foreground/[0.04] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-colors duration-700 pointer-events-none"></div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10 border-b border-border/50 pb-8 relative z-10">
                  <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transform group-hover:-rotate-6 transition-all duration-500 shadow-sm shrink-0">
                    {category.icon}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold font-heading tracking-tight">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-4 relative z-10">
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-6 py-3 bg-background border border-border text-foreground font-semibold tracking-wider uppercase text-sm md:text-base rounded-full shadow-sm group-hover:border-foreground/30 transition-colors duration-300 hover:!bg-foreground hover:!text-background cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
