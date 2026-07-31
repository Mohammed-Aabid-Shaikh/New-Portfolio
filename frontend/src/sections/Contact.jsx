import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Check if user has already submitted a message in the past
  useEffect(() => {
    const previousSubmission = localStorage.getItem('portfolioMessageSent');
    if (previousSubmission === 'true') {
      setHasSubmitted(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (hasSubmitted) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value || "New Portfolio Inquiry",
      message: e.target.message.value,
    };

    try {
      // Sending to our Vercel Serverless Function
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setHasSubmitted(true);
        localStorage.setItem('portfolioMessageSent', 'true');
        e.target.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

          {/* Left Column: Typography & Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="text-5xl sm:text-[4rem] md:text-[6rem] lg:text-[7rem] font-bold font-heading leading-[0.85] tracking-tighter uppercase mb-10">
                Ready to <br />
                <span className="text-muted-foreground italic font-serif lowercase tracking-normal text-[3rem] sm:text-[3.5rem] md:text-[5.5rem] lg:text-[6.5rem]">innovate?</span>
              </h2>
              <p className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed max-w-md mb-16">
                I'm currently available for freelance projects, technical consulting, and full-time opportunities.
              </p>
            </div>

            <div className="space-y-12">
              <div>
                <p className="text-sm font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4">Direct Email</p>
                <a
                  href="mailto:shaikhmohammedaabid@gmail.com"
                  className="text-lg sm:text-xl md:text-3xl font-heading font-bold hover:text-muted-foreground transition-colors relative group inline-block break-all"
                >
                  shaikhmohammedaabid@gmail.com
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-foreground transition-transform duration-500 origin-right group-hover:scale-x-0"></span>
                </a>
              </div>

              <div>
                <p className="text-sm font-bold tracking-[0.2em] uppercase text-muted-foreground mb-6">Digital Presence</p>
                <div className="flex items-center gap-6">
                  <a
                    href="https://linkedin.com/in/mohammed-aabid-shaikh"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center w-16 h-16 rounded-full border border-border bg-background text-foreground hover:bg-foreground hover:text-background transition-all duration-300 transform hover:-translate-y-2 shadow-sm"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={24} />
                  </a>
                  <a
                    href="https://github.com/Mohammed-Aabid-Shaikh"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center w-16 h-16 rounded-full border border-border bg-background text-foreground hover:bg-foreground hover:text-background transition-all duration-300 transform hover:-translate-y-2 shadow-sm"
                    aria-label="GitHub"
                  >
                    <FaGithub size={24} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Minimalist Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card/50 border border-border/50 p-8 md:p-12 lg:p-16 rounded-[2rem] md:rounded-[3rem] shadow-xl backdrop-blur-sm relative overflow-hidden"
          >
            {/* Background blur */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-foreground/[0.03] rounded-full blur-3xl pointer-events-none"></div>

            {hasSubmitted && submitStatus !== 'error' ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center relative z-10 space-y-6">
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold font-heading">Message Sent!</h3>
                <p className="text-lg text-muted-foreground max-w-sm">
                  Thank you for reaching out. I've received your message and will get back to you shortly.
                </p>
                <p className="text-sm font-bold tracking-widest uppercase text-muted-foreground mt-8">
                  (Only one message allowed per session)
                </p>
              </div>
            ) : (
              <form className="space-y-12 relative z-10" onSubmit={handleSubmit}>

                <div className="relative group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={isSubmitting}
                    className="w-full bg-transparent border-b-2 border-border py-4 text-xl md:text-2xl focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/40 font-heading font-medium disabled:opacity-50"
                    placeholder="What's your name?"
                  />
                </div>

                <div className="relative group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={isSubmitting}
                    className="w-full bg-transparent border-b-2 border-border py-4 text-xl md:text-2xl focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/40 font-heading font-medium disabled:opacity-50"
                    placeholder="What's your email?"
                  />
                </div>

                <div className="relative group">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    disabled={isSubmitting}
                    className="w-full bg-transparent border-b-2 border-border py-4 text-xl md:text-2xl focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/40 font-heading font-medium disabled:opacity-50"
                    placeholder="Subject (Optional)"
                  />
                </div>

                <div className="relative group">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    disabled={isSubmitting}
                    className="w-full bg-transparent border-b-2 border-border py-4 text-xl md:text-2xl focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/40 font-heading font-medium resize-none disabled:opacity-50"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                {submitStatus === 'error' && (
                  <p className="text-red-500 font-medium">Something went wrong. Is the backend server running?</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group cursor-pointer flex items-center justify-center gap-4 w-full bg-foreground text-background py-6 rounded-full font-bold uppercase tracking-[0.2em] text-sm md:text-base hover:scale-[1.02] transition-transform duration-300 shadow-xl mt-8 disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
