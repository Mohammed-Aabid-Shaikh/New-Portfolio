import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Technical Consultant',
      company: 'Que Info Tech',
      location: 'Ahmedabad',
      date: 'Present',
      highlights: [
        'Developing comprehensive Power Apps Solutions for enterprise clients.',
        'Automating complex business workflows using Power Automate.',
        'Driving business automation to increase operational efficiency.',
        'Building Full Stack Applications tailored to specific business needs.'
      ]
    },
    {
      title: 'Web Developer Intern',
      company: 'Vault-Tech',
      location: 'Ahmedabad',
      date: 'Previous',
      highlights: [
        'Developed a responsive Food Recipe Website from scratch.',
        'Engaged in active Team Collaboration using agile methodologies.',
        'Adopted Professional Development Practices including version control and code reviews.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Professional Experience</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              My journey working with diverse teams, architecting systems, and delivering high-impact digital solutions.
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main glowing timeline line */}
          <div className="absolute left-[27px] md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-border via-foreground/20 to-transparent z-0"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-16 md:pl-24"
              >
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-[11px] top-6 w-14 h-14 bg-background border-4 border-muted rounded-full flex items-center justify-center z-20 shadow-lg transition-colors duration-500">
                  <Briefcase size={20} className="text-foreground" />
                </div>
                
                {/* Content Card */}
                <div className="bg-card border border-border rounded-3xl p-8 md:p-10 hover:shadow-2xl hover:border-foreground/30 transition-all duration-500 relative overflow-hidden group">
                  
                  {/* Watermark Company Name */}
                  <div className="absolute -right-4 -bottom-8 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-700 pointer-events-none select-none">
                    <h3 className="text-[6rem] md:text-[8rem] font-bold font-heading leading-none whitespace-nowrap">
                      {exp.company.split(' ')[0]}
                    </h3>
                  </div>

                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                      <div>
                        <h3 className="text-3xl md:text-4xl font-bold font-heading mb-4 group-hover:text-foreground/80 transition-colors">
                          {exp.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-5 text-muted-foreground font-medium text-lg">
                          <span className="flex items-center gap-2 text-foreground">
                            <Briefcase size={18} />
                            {exp.company}
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin size={18} />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      
                      <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-background border border-border rounded-full text-sm font-bold uppercase tracking-widest shrink-0 shadow-sm">
                        <Calendar size={18} />
                        {exp.date}
                      </div>
                    </div>
                    
                    <div className="w-full h-[1px] bg-border/50 mb-8"></div>
                    
                    <ul className="space-y-5">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start group/item">
                          <CheckCircle2 size={24} className="mr-4 mt-0.5 text-muted-foreground group-hover/item:text-foreground transition-colors shrink-0" strokeWidth={1.5} />
                          <span className="text-foreground/80 leading-relaxed text-lg font-medium">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
