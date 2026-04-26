import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeInUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: "easeOut" },
  },
});

const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, delay, ease: "easeOut" },
  },
});

const aboutHighlights = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Responsive UI",
  "API Integration",
  "Performance",
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="about"
      className="min-h-screen py-20 relative w-full"
      ref={ref}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-forest-950/10 to-background" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          className="mb-16 relative"
          variants={scaleIn(0)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="pointer-events-none absolute -inset-6 z-0 rounded-[44px] border-2 border-emerald-500/55 shadow-[0_0_34px_rgba(16,185,129,0.22)]"
            animate={{
              rotate: [0, 2.5, 0, -2.5, 0],
              x: [0, 8, 0, -8, 0],
              y: [0, -6, 0, 6, 0],
              opacity: [0.25, 0.5, 0.25],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -inset-12 z-0 rounded-[60px] border-2 border-emerald-300/35 shadow-[0_0_44px_rgba(5,150,105,0.18)]"
            animate={{
              rotate: [0, -4, 0, 4, 0],
              x: [0, -10, 0, 10, 0],
              y: [0, 8, 0, -8, 0],
              opacity: [0.14, 0.3, 0.14],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
          />

          <div className="relative z-10 overflow-hidden rounded-[32px] border border-emerald-500/30 bg-black/40 p-8 text-center shadow-2xl backdrop-blur-xl md:p-10 lg:p-12">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-forest-500/5" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-white mb-6 drop-shadow-md uppercase italic">
                About Me
              </h2>
              <motion.p
                className="mx-auto max-w-4xl text-lg md:text-xl text-muted-foreground leading-relaxed"
                variants={fadeInUp(0.2)}
              >
                I build modern web experiences that feel fast, elegant, and effortless to use.
              </motion.p>

              <motion.div
                className="mx-auto mt-6 max-w-4xl space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed"
                variants={fadeInUp(0.3)}
              >
                <p>
                  I am a frontend-focused Software Developer with 1+ year of experience
                  creating scalable digital products using{" "}
                  <span className="font-semibold text-emerald-300">React.js</span> and{" "}
                  <span className="font-semibold text-emerald-300">Next.js</span>.
                </p>
                <p>
                  My strength is turning ideas into polished interfaces with reusable
                  components, clean architecture, and smooth user journeys that feel natural
                  on every screen.
                </p>
                <p>
                  From e-commerce platforms to job portals, I have built features like
                  authentication, product flows, and API-powered dashboards while keeping
                  performance, maintainability, and user experience at the center.
                </p>
              </motion.div>

              <motion.div
                className="relative z-10 mt-8 flex flex-wrap justify-center gap-3"
                variants={fadeInUp(0.4)}
              >
                {aboutHighlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.12)] md:text-base"
                  >
                    {highlight}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={fadeInUp(0.6)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="bg-black/40 backdrop-blur-md rounded-2xl p-8 border border-emerald-500/30 shadow-xl hover:border-emerald-500/50 transition duration-500 group relative overflow-hidden"
            variants={scaleIn(0.2)}
            whileHover={{ 
              y: -8,
              boxShadow: "0 20px 40px rgba(16, 185, 129, 0.2)",
              borderColor: "rgba(16, 185, 129, 0.6)"
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-2xl font-semibold mb-4 group-hover:text-emerald-400 transition-colors relative z-10">My Vision</h3>
            <p className="text-muted-foreground leading-relaxed relative z-10">
              My vision is to create digital products that are not just functional, but
              memorable products that solve real problems and leave users with a smooth,
              confident experience.
            </p>
          </motion.div>

          <motion.div
            className="bg-black/40 backdrop-blur-md rounded-2xl p-8 border border-emerald-500/30 shadow-xl hover:border-emerald-500/50 transition duration-500 group relative overflow-hidden"
            variants={scaleIn(0.4)}
            whileHover={{ 
              y: -8,
              boxShadow: "0 20px 40px rgba(16, 185, 129, 0.2)",
              borderColor: "rgba(16, 185, 129, 0.6)"
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-2xl font-semibold mb-4 group-hover:text-emerald-400 transition-colors relative z-10">Beyond Tech</h3>
            <p className="text-muted-foreground leading-relaxed relative z-10">
              Beyond development, I explore voiceover, digital selling, and video editing,
              blending creativity with communication to tell better stories and create
              stronger impact.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
