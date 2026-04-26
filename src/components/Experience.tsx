import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { BriefcaseBusiness, Building2, CalendarDays } from "lucide-react";

const experiences = [
  {
    year: "March 2025 - Present",
    role: "Junior Software Developer",
    company: "TM Innovations",
    summary:
      "Working on modern web application development with a strong focus on frontend systems, API integration, and reusable UI architecture.",
    points: [
      "Developed responsive UI components using React.js and Next.js, improving usability across devices.",
      "Integrated frontend with backend APIs built using Laravel and Django.",
      "Built reusable components to reduce code duplication and improve maintainability.",
      "Collaborated with backend developers to implement dynamic features and fix UI bugs.",
      "Used prompt engineering techniques to speed up development and debugging processes.",
    ],
  },
  {
    year: "2024",
    role: "Web Development Intern",
    company: "Prasunet",
    summary:
      "Worked on practical web development tasks with a focus on responsive UI building and frontend implementation.",
    points: [
      "Built and refined responsive web pages using HTML, CSS, JavaScript, and React.",
      "Created reusable interface sections to improve consistency and reduce repetition.",
      "Improved page structure, styling, and usability across different screen sizes.",
      "Gained hands-on experience with real project workflows, debugging, and deployment basics.",
    ],
  },
  {
    year: "2024",
    role: "Frontend / Web Development Intern",
    company: "Cod Alpha",
    summary:
      "Contributed to frontend-focused assignments and mini projects while strengthening practical development skills.",
    points: [
      "Developed interactive UI components and implemented modern frontend layouts.",
      "Worked on task-based projects to improve problem solving and clean code practices.",
      "Integrated design ideas into working pages with attention to responsiveness.",
      "Strengthened project delivery habits through internship-based real-world exercises.",
    ],
  },
  {
    year: "July 2023 - August 2023",
    role: "Web Developer Intern",
    company: "Hazino Technologies",
    summary:
      "Built responsive pages and supported web feature development while gaining real-time project workflow exposure.",
    points: [
      "Enhanced responsive web pages using HTML, CSS, JavaScript, and React.",
      "Assisted in building job portal features including user login, registration, and job search.",
      "Executed reusable UI components and improved page responsiveness.",
      "Worked closely with the development team to understand real-time project workflows.",
    ],
  },
];

const Experience = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-forest-950/10 to-background" />
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-forest-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <motion.div 
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-200 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.15)]"
            animate={{ 
              boxShadow: ["0 0 15px rgba(16,185,129,0.1)", "0 0 25px rgba(16,185,129,0.2)", "0 0 15px rgba(16,185,129,0.1)"] 
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <BriefcaseBusiness className="h-4 w-4" />
            Professional Journey
          </motion.div>
          <h2 className="text-4xl font-black text-white md:text-7xl tracking-tighter italic uppercase">
            Experience <span className="text-gradient">Timeline</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 leading-relaxed">
            A chronicle of my professional evolution, internship milestones, and technical growth.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-5xl px-4 sm:px-0">
          {/* Animated Timeline Line */}
          <div className="absolute left-4 top-0 h-full w-px bg-emerald-500/10 md:left-1/2 md:-translate-x-1/2">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-emerald-400 via-forest-500 to-transparent origin-top"
              style={{ height: "100%", scaleY: pathLength }}
            />
          </div>

          <div className="space-y-12 sm:space-y-20">
            {experiences.map((item, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={`${item.company}-${item.role}`}
                  initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                  className={`relative md:flex ${isEven ? "md:justify-start" : "md:justify-end"}`}
                >
                  {/* Timeline Dot with Pulse */}
                  <div className="absolute left-4 top-10 z-20 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-black bg-emerald-500 md:left-1/2">
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-emerald-400"
                      animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>

                  {/* Experience Card */}
                  <motion.div 
                    className="ml-10 rounded-[32px] border border-emerald-500/30 bg-black/40 p-6 shadow-2xl backdrop-blur-xl md:ml-0 md:w-[calc(50%-3rem)] md:p-8 hover:border-emerald-500/60 transition-colors duration-500 group relative overflow-hidden"
                    whileHover={{ 
                      y: -10,
                      scale: 1.02,
                      boxShadow: "0 25px 50px rgba(0,0,0,0.5), 0 0 30px rgba(16, 185, 129, 0.15)"
                    }}
                  >
                    {/* Inner Glow on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <motion.div 
                          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                          whileHover={{ scale: 1.1, backgroundColor: "rgba(16, 185, 129, 0.2)" }}
                        >
                          <CalendarDays className="h-3.5 w-3.5" />
                          {item.year}
                        </motion.div>
                        <div className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 group-hover:text-emerald-300 transition-colors">
                          <Building2 className="h-4 w-4" />
                          {item.company}
                        </div>
                      </div>

                      <h3 className="text-2xl font-black text-white md:text-3xl tracking-tight group-hover:text-emerald-400 transition-colors">
                        {item.role}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors">
                        {item.summary}
                      </p>

                      <div className="mt-8 space-y-4">
                        {item.points.map((point, pIdx) => (
                          <motion.div 
                            key={point} 
                            className="flex items-start gap-4"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + (pIdx * 0.1) }}
                          >
                            <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] group-hover:scale-125 transition-transform" />
                            <p className="text-sm leading-relaxed text-gray-400 group-hover:text-gray-200 transition-colors md:text-base">
                              {point}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
