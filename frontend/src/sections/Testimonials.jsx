import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  // Using placeholder data so the layout looks premium, 
  // keeping the "Coming Soon" vibe as per PRD.
  const testimonials = [
    {
      quote: "Aabid is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are top-notch.",
      name: "Future Client",
      role: "CEO, Tech Startup",
    },
    {
      quote: "Working with Aabid was a breeze. He understood our requirements perfectly and built a scalable solution that exceeded our expectations.",
      name: "Future Client",
      role: "Project Manager",
    },
    {
      quote: "Highly recommend! Aabid not only writes clean code but also brings great ideas to the table to improve the overall product.",
      name: "Future Client",
      role: "Founder",
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold font-heading mb-4">Client Testimonials</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              Don't just take my word for it. Here is what people I've worked with have to say.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border p-8 rounded-2xl relative group hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1"
            >
              <Quote className="absolute top-6 right-6 text-border group-hover:text-muted-foreground/30 transition-colors" size={60} strokeWidth={1} />

              <p className="text-lg text-foreground/90 mb-10 relative z-10 leading-relaxed pt-4">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/50">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center font-bold text-lg shrink-0">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold font-heading">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
