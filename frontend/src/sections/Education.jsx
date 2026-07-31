import { motion } from 'framer-motion';
import NebulaEducationCard from '../components/NebulaEducationCard';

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto place-items-center">
          
          <NebulaEducationCard 
            title="Master of Computer Application"
            status="Pursuing"
            date="2025 - Present"
            university="LJ University"
            type="Post-Graduate"
            index={0}
          />
          
          <NebulaEducationCard 
            title="Bachelor of Computer Application"
            status="Graduated 2025"
            date="2022 - 2025"
            university="LJ University"
            type="Undergraduate"
            index={1}
          />

        </div>
      </div>
    </section>
  );
};

export default Education;
