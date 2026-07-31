import { motion } from 'framer-motion';

const Testimonials = () => {
  // Using placeholder data so the layout looks premium, 
  // keeping the "Coming Soon" vibe as per PRD.
  const testimonials = [
    {
      quote: "Aabid is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are top-notch.",
      name: "Future Client",
      role: "CEO",
      company: "Tech Startup",
      tag: "Development"
    },
    {
      quote: "Working with Aabid was a breeze. He understood our requirements perfectly and built a scalable solution that exceeded our expectations.",
      name: "Future Client",
      role: "Project Manager",
      company: "Software Inc",
      tag: "Engineering"
    },
    {
      quote: "Highly recommend! Aabid not only writes clean code but also brings great ideas to the table to improve the overall product.",
      name: "Future Client",
      role: "Founder",
      company: "Innovate LLC",
      tag: "Product"
    }
  ];

  const colorThemes = [
    {
      dotGlow: "bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.8)]",
      bgInner: "bg-[#05000a]",
      tint: "bg-violet-500/5",
      tagText: "text-violet-500/70",
      quoteText: "text-violet-400/90 drop-shadow-[0_0_3px_rgba(167,139,250,0.6)]",
      avatarRing: "bg-violet-950 shadow-[0_0_10px_rgba(139,92,246,0.2)]",
      avatarBorder: "border-violet-500/50 hue-rotate-[240deg]",
      nameText: "text-violet-300 drop-shadow-[0_0_4px_rgba(196,181,253,0.6)]",
      roleText: "text-violet-500/70",
      companyText: "text-violet-400 drop-shadow-[0_0_6px_rgba(167,139,250,0.8)]"
    },
    {
      dotGlow: "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]",
      bgInner: "bg-[#0a0600]",
      tint: "bg-amber-500/5",
      tagText: "text-amber-500/70",
      quoteText: "text-amber-300/90 drop-shadow-[0_0_3px_rgba(251,191,36,0.45)]",
      avatarRing: "bg-amber-950 shadow-[0_0_10px_rgba(245,158,11,0.2)]",
      avatarBorder: "border-amber-500/50 hue-rotate-[10deg]",
      nameText: "text-amber-300 drop-shadow-[0_0_4px_rgba(253,230,138,0.45)]",
      roleText: "text-amber-500/70",
      companyText: "text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]"
    },
    {
      dotGlow: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]",
      bgInner: "bg-[#021006]",
      tint: "bg-emerald-500/5",
      tagText: "text-emerald-500/70",
      quoteText: "text-emerald-300/90 drop-shadow-[0_0_3px_rgba(16,185,129,0.45)]",
      avatarRing: "bg-emerald-950 shadow-[0_0_10px_rgba(16,185,129,0.2)]",
      avatarBorder: "border-emerald-500/50 hue-rotate-[90deg]",
      nameText: "text-emerald-300 drop-shadow-[0_0_4px_rgba(110,231,183,0.6)]",
      roleText: "text-emerald-500/70",
      companyText: "text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.8)]"
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Client Testimonials</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take my word for it. Here is what people I've worked with have to say.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const theme = colorThemes[index % colorThemes.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-full p-3 rounded-[32px] bg-zinc-800 shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),_0_20px_40px_-10px_rgba(0,0,0,0.9),_0_0_0_1px_rgba(0,0,0,1)] flex flex-col relative h-full min-h-[300px]"
              >
                {/* Glowing Dots */}
                <div className={`absolute bottom-5 right-6 w-2 h-2 rounded-full ${theme.dotGlow} animate-pulse`} style={{ animationDelay: `${index * 0.5}s` }}></div>
                <div className="absolute bottom-5 right-10 w-2 h-2 rounded-full bg-zinc-700 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]"></div>

                <div className={`relative h-full rounded-[20px] ${theme.bgInner} p-6 shadow-[inset_0_0_40px_rgba(0,0,0,1)] border-[6px] border-zinc-950 flex flex-col justify-between overflow-hidden`}>
                  {/* Grid overlay */}
                  <div className="absolute inset-0 pointer-events-none z-20 opacity-30 mix-blend-overlay"
                    style={{ background: 'repeating-linear-gradient(0deg,#000,#000 2px,transparent 2px,transparent 4px)' }}></div>
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none z-10 rounded-t-[14px]"></div>
                  <div className={`absolute inset-0 ${theme.tint} mix-blend-screen pointer-events-none z-10 animate-pulse`}
                    style={{ animationDuration: '4.5s' }}></div>

                  <div className="relative z-30 mb-8">
                    <span className={`text-xs font-light ${theme.tagText} uppercase tracking-widest block mb-4`}>
                      {testimonial.tag}
                    </span>
                    <p className={`text-sm md:text-base ${theme.quoteText} font-light leading-relaxed font-sans`}>
                      “{testimonial.quote}”
                    </p>
                  </div>

                  <div className="relative z-30 flex items-center gap-4 mt-auto">
                    <div className={`relative p-0.5 rounded-full ${theme.avatarRing} shrink-0`}>
                      {testimonial.image ? (
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className={`w-10 h-10 rounded-full border-[1.5px] ${theme.avatarBorder} object-cover opacity-80 mix-blend-luminosity grayscale sepia-[.5]`}
                        />
                      ) : (
                        <div className={`w-10 h-10 rounded-full border-[1.5px] ${theme.avatarBorder} flex items-center justify-center font-bold text-lg bg-zinc-900 ${theme.nameText}`}>
                          {testimonial.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-sm ${theme.nameText} font-light truncate`}>
                        {testimonial.name}
                      </div>
                      <div className={`text-[10px] ${theme.roleText} font-extralight uppercase tracking-widest truncate`}>
                        {testimonial.role}
                      </div>
                    </div>
                    <span className={`ml-auto ${theme.companyText} text-sm font-light shrink-0 text-right`}>
                      {testimonial.company}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
