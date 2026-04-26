
import { motion, useTransform, useScroll } from 'framer-motion';
import AnimatedText from './AnimatedText';
import TechOrbit from './TechOrbit';
import { memo, useEffect, useState, useRef, useCallback } from 'react';
import {
  Mail, ArrowRight, Briefcase, MapPin, Code,
  Github, Linkedin, MessageCircle
} from 'lucide-react';

// Memoized roles array to prevent re-creation
const ROLES = [
  "React Developer",
  "JavaScript/TypeScript Developer",
  "Software Developer",
  "UI/UX Designer",
  "AI Prompt Engineer",
  "Web Developer"
] as const;

// Memoized pickup lines
const HR_PICKUP_LINES = [
 "Frontend developer crafting seamless user experiences",
 "I don’t just build websites — I build experiences",
 "React developer focused on performance and clean UI",
 "Designing the web, one component at a time",
 "Pixels + Logic = My playground"
] as const;

const Hero = memo(() => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Enhanced parallax values for better 3D effect
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const avatarRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  const handleHireMe = useCallback(() => {
    const subject = "Project Inquiry - I'd Like to Hire You";
    const body = `Hello Ruthranayaki,

I came across your impressive portfolio website and I'm interested in discussing a potential project with you.

Project Overview:
[Brief description of your project/requirements]

Timeline:
[Your expected timeline]

Budget Range:
[Your budget range if applicable]

Looking forward to hearing from you soon!

Best regards,
[Your Name]`;

    window.location.href = `mailto:thanan757@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, []);

  const [currentPickupLine, setCurrentPickupLine] = useState<string>(HR_PICKUP_LINES[0]);

  // Rotate through pickup lines
  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * HR_PICKUP_LINES.length);
      setCurrentPickupLine(HR_PICKUP_LINES[randomIndex]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      if (Math.abs(window.scrollY - scrollY) > 5) {
        setScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex items-start justify-center pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-24 lg:pb-20 w-full overflow-hidden">
      {/* Enhanced gradient background with emerald theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest-950/30 via-background to-emerald-950/20" />

      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-radial from-emerald-500/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-radial from-forest-500/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

<div className="absolute inset-x-0 top-8 z-30 px-4 sm:top-15 sm:px-6 lg:top-15 lg:px-8">
        <div className="flex items-start justify-between gap-6">
          <motion.div
            className="glass-card max-w-[min(100%,32rem)] p-4 border border-emerald-500/30 relative overflow-hidden ml-6 sm:ml-8 lg:ml-20 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-forest-500/5"></div>
            <p className="text-emerald-300/80 italic font-medium tracking-wide">"{currentPickupLine}"</p>
          </motion.div>

          <div className="flex gap-3 shrink-0 mr-6 sm:mr-8 lg:mr-20">
          {[
            { href: "https://www.linkedin.com/in/ruthra28/", icon: Linkedin, label: "LinkedIn" },
            { href: "https://github.com/ruthranayaki03", icon: Github, label: "GitHub" },
            { href: "https://api.whatsapp.com/send?phone=919655231617", icon: MessageCircle, label: "WhatsApp" }
          ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 bg-white/5 hover:bg-emerald-500/10 rounded-full flex items-center justify-center border border-white/10 hover:border-emerald-500/50 transition-all text-gray-400 hover:text-emerald-400 shadow-lg hover:shadow-emerald-500/20"
                whileHover={{ 
                  scale: 1.2, 
                  rotate: 12,
                  boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)"
                }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon size={20} />
              </motion.a>
          ))}
        </div>
        </div>
      </div>

      <div className="section-container flex flex-col items-center justify-center gap-8 sm:gap-12 z-10 w-full px-4 sm:px-6 lg:px-8 lg:flex-row relative pt-10 sm:pt-14 lg:pt-6">

        {/* Left Side: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ y: contentY, opacity: contentOpacity }}
          className="z-10 text-center lg:text-left flex-1 w-full lg:w-[55%]"
        >
          <motion.h2
            className="text-xl md:text-2xl mb-4 text-emerald-400 font-medium tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            HELLO, I'M
          </motion.h2>
          <motion.h1
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 cinematic-text"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="text-gradient">Ruthranayaki</span>
          </motion.h1>
          <motion.div
            className="text-lg sm:text-2xl md:text-3xl lg:text-3xl font-semibold mb-6 sm:mb-8 min-h-12 sm:min-h-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
          <AnimatedText texts={[...ROLES]} className="text-emerald-500" interval={2500} />
          </motion.div>
          {/* <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto lg:mx-0 mb-6 text-gray-300 leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
Turning ideas into real-world web applications by combining clean code, modern design, and seamless user experience.          </motion.p> */}

          {/* Cinematic HR pickup line */}
         

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <motion.a
              href="/Ruthranayaki_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-forest-700 rounded-full font-bold text-white shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/50 transition-all group overflow-hidden relative"
              whileHover={{ 
                scale: 1.08,
                boxShadow: "0 0 25px rgba(16, 185, 129, 0.4)"
              }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Mail size={18} />
                View My Resume
                <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>

            <motion.a
              href="#projects"
              className="px-8 py-3 border border-emerald-500/30 rounded-full font-bold text-white hover:bg-emerald-500/10 transition-all flex items-center justify-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View My Work
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          {/* Information cards */}
          
        </motion.div>

        {/* Right Side: Tech Orbit (Replaces Avatar) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, type: "spring", delay: 0.2 }}
          className="perspective z-10 flex flex-col items-center justify-center w-full lg:w-[45%] mt-10 lg:mt-0 relative lg:scale-95"
          style={{ y: avatarY, rotateY: avatarRotate }}
        >
          <TechOrbit />
        </motion.div>
      </div>

    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
