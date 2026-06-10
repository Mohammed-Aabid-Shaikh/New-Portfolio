import { motion } from 'framer-motion';
import { Lightbulb, Users, Zap, Wrench, Quote } from 'lucide-react';

const About = () => {
  const cards = [
    { title: 'Problem Solver', icon: <Lightbulb size={28} />, desc: 'Tackling complex challenges with strategic thinking.' },
    { title: 'Team Player', icon: <Users size={28} />, desc: 'Collaborating seamlessly to deliver great results.' },
    { title: 'Fast Learner', icon: <Zap size={28} />, desc: 'Quickly adapting to new technologies and tools.' },
    { title: 'Solution Builder', icon: <Wrench size={28} />, desc: 'Creating robust, scalable digital solutions.' },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-muted/20 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Text Section */}
        <div className="mb-24 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold font-heading mb-8 tracking-tight">
              Hello, I'm Aabid.
            </h2>
            <p className="text-2xl md:text-4xl font-medium leading-tight text-foreground/90 mb-10 font-heading">
              A passionate Full Stack Developer with a strong focus on building scalable web applications and intuitive digital experiences.
            </p>
            <div className="w-24 h-1 bg-foreground mb-10"></div>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              My journey in tech has equipped me with a diverse skill set, spanning from modern frontend frameworks like React and Next.js to robust backend technologies like Django and Laravel. I believe in clean code, user-centric design, and continuous learning.
            </p>
          </motion.div>
        </div>

        {/* Four Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border p-8 rounded-3xl group hover:shadow-2xl hover:-translate-y-2 hover:border-foreground/30 transition-all duration-500 flex flex-col justify-between aspect-square md:aspect-auto lg:aspect-square relative overflow-hidden"
            >
              {/* Huge background icon */}
              <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-700 pointer-events-none">
                {card.icon}
              </div>

              <div className="w-14 h-14 bg-muted border border-border rounded-2xl flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-colors duration-500 shadow-sm relative z-10">
                {card.icon}
              </div>
              
              <div className="relative z-10 mt-12 md:mt-auto">
                <h3 className="text-2xl font-bold font-heading mb-3">{card.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Development Philosophy Block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-foreground text-background p-10 md:p-16 lg:p-20 rounded-[3rem] relative overflow-hidden group shadow-2xl"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-background/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <Quote className="absolute top-10 right-10 md:top-16 md:right-16 text-background/10 transform group-hover:scale-110 transition-transform duration-700" size={120} strokeWidth={1} />
          
          <div className="relative z-10 max-w-4xl">
            <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-background/60 mb-8">
              Development Philosophy
            </h3>
            <p className="text-3xl md:text-5xl font-medium leading-tight font-heading mb-10">
              "My development philosophy centers around solving real-world problems through elegant technology."
            </p>
            <p className="text-xl text-background/80 leading-relaxed max-w-2xl">
              Whether I'm building a complex ERP system, a sleek business website, or automating workflows with Power Apps, my goal is always to deliver immense value and drive business success.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
