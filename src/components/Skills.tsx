import { motion } from 'framer-motion';
import { Code, BrainCircuit, Database, Globe, Layers, Cpu, PencilRuler, CheckCircle, Cloud, Settings } from 'lucide-react';

type SkillItem = {
  name: string;
  icon: string;
};

type SkillCategory = {
  title: string;
  icon: JSX.Element;
  skills: SkillItem[];
};

const skillCategories: SkillCategory[] = [
 {
  title: "Core Technologies",
      icon: <Code className="text-yellow-400" size={24} />,
  skills: [
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "SCSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" }
  ]
 },
 {
  title: "Frameworks & Libraries",
      icon: <Globe className="text-emerald-400" size={24} />,

  skills: [
    { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "GSAP", icon: "https://cdn.simpleicons.org/greensock/88CE02" },
    { name: "Framer Motion", icon: "https://cdn.simpleicons.org/framer/0055FF" },
    { name: "MUI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" }
  ]
 },
 {
  title: "Backend Technologies",
      icon: <Cpu className="text-yellow-400" size={24} />,
  skills: [
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
    { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
    { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" }
  ]
 },
 {
  title: "Database",
      icon: <Database className="text-forest-400" size={24} />,

  skills: [
    { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" }
  ]
 },
 {
  title: "DevOps & Cloud",
      icon: <Layers className="text-emerald-400" size={24} />,

  skills: [
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "AWS", icon: "https://cdn.simpleicons.org/amazonwebservices/FF9900" }
  ]
 },
 {
  title: "Tools & Platforms",
      icon: <Settings className="text-rose-400" size={24} />,
  skills: [
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
    { name: "Jira", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg" },
    { name: "cPanel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cpanel/cpanel-original.svg" },
    {name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  ]
 }
];

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.08,
      ease: "easeOut",
    },
  }),
};

const iconFloatAnimation = {
  y: [0, -3, 0],
  rotate: [0, 1.5, 0, -1.5, 0],
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-forest-950/20 via-black to-emerald-950/20 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#10B98111_1px,transparent_1px),linear-gradient(to_bottom,#10B98111_1px,transparent_1px)] bg-[size:44px_44px]" />

      <div className="section-container relative z-10">
        <motion.h2
          className="section-title text-3xl md:text-5xl text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-forest-500 to-lime-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          Tech Stack
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
A collection of technologies powering my work.
        </motion.p>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.05 }}
              className="rounded-3xl border border-emerald-500/30 bg-black/40 p-4 sm:p-5 backdrop-blur-md shadow-2xl hover:border-emerald-500/50 transition-colors duration-500"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      custom={skillIndex}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={{ 
                        y: -6, 
                        scale: 1.05,
                        boxShadow: "0 10px 25px rgba(16, 185, 129, 0.25)"
                      }}
                      className="group relative inline-flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-2xl border border-emerald-400/20 bg-white/[0.04] px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-all duration-300 hover:w-auto hover:min-w-[164px] hover:justify-start hover:gap-2.5 hover:border-emerald-300/40 hover:bg-white/[0.06] hover:px-3.5 hover:shadow-[0_0_22px_rgba(16,185,129,0.22)]"
                    >
                      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div className="absolute inset-0 rounded-2xl border border-emerald-300/20 shadow-[inset_0_0_12px_rgba(255,255,255,0.05),0_0_18px_rgba(16,185,129,0.14)]" />
                        <div className="absolute -left-1/4 top-0 h-full w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-md" />
                      </div>
                      <motion.div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-200/10 bg-transparent shadow-[inset_0_0_10px_rgba(255,255,255,0.03)]"
                        animate={iconFloatAnimation}
                        transition={{
                          duration: 2.6,
                          delay: skillIndex * 0.12,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="h-5 w-5 object-contain"
                        />
                      </motion.div>
                      <span className="max-w-0 overflow-hidden whitespace-nowrap text-base font-medium text-white opacity-0 transition-all duration-300 group-hover:ml-0.5 group-hover:max-w-[160px] group-hover:opacity-100">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
