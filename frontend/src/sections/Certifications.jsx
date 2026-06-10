import { motion } from 'framer-motion';
import { Award, FileText, ExternalLink } from 'lucide-react';

// Import PDF assets
import awsCert from '../assets/certificates/AWS_Academy_Graduate___AWS_Academy_Cloud_Architecting.pdf';
import sqlCert from '../assets/certificates/Coursera sql Aabid.pdf';
import jsCert from '../assets/certificates/Coursera_JavaScript.pdf';
import laravelCert from '../assets/certificates/Coursera_aabid_laravel.pdf';
import uiuxCert from '../assets/certificates/UI_UX.pdf';
import vtsCert from '../assets/certificates/VTS_OCT_8048_Certificate.pdf';
import pythonCert from '../assets/certificates/python_aabid.pdf';

const Certifications = () => {
  const certifications = [
    { name: 'AWS Cloud Architecting', issuer: 'AWS Academy', file: awsCert },
    { name: 'JavaScript Specialization', issuer: 'Coursera', file: jsCert },
    { name: 'Laravel Framework', issuer: 'Coursera', file: laravelCert },
    { name: 'Python Programming', issuer: 'Coursera', file: pythonCert },
    { name: 'SQL Fundamentals', issuer: 'Coursera', file: sqlCert },
    { name: 'UI/UX Design', issuer: 'Certification', file: uiuxCert },
    { name: 'VTS Internship Excellence', issuer: 'Vault-Tech', file: vtsCert },
    { name: 'Archetype 2024', issuer: 'Archetype', file: null },
    { name: 'Dewang Mehta Award', issuer: 'Dewang Mehta Foundation', file: null },
  ];

  return (
    <section id="certifications" className="py-24 bg-muted/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Certifications</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A collection of my professional certifications, awards, and continuous learning milestones.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.a
              key={index}
              href={cert.file || '#'}
              target={cert.file ? "_blank" : "_self"}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group bg-card border border-border p-6 rounded-2xl flex items-center gap-5 transition-all duration-300 relative overflow-hidden ${
                cert.file ? 'hover:shadow-lg hover:border-foreground/30 hover:-translate-y-1 cursor-pointer' : 'opacity-80 cursor-default'
              }`}
            >
              {/* Subtle Background Accent */}
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-muted rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="p-4 bg-muted rounded-xl shrink-0 relative z-10 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                <Award size={28} />
              </div>
              
              <div className="relative z-10 flex-grow pr-4">
                <h3 className="text-lg font-bold font-heading mb-1 text-foreground/90 group-hover:text-foreground transition-colors">
                  {cert.name}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">
                  {cert.issuer}
                </p>
              </div>

              {cert.file && (
                <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <ExternalLink size={20} className="text-muted-foreground" />
                </div>
              )}
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
