import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Code2, BarChart3, Play,ShoppingCart, Globe, Building2, Cuboid} from "lucide-react";

type Project = {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  features: string[];
  category?: string;
  type?: string;
  icon: JSX.Element;
  gradient: string;
  bgPattern: string;
  liveUrl: string;
  githubUrl: string;
};

const projectsData: Project[] = [
  {
  id: 1,
  title: "Hiring & Portal Platform (Saas)",
  description: "A full-featured recruitment platform designed to streamline hiring processes with ATS workflows, coding assessments, and real-time interview capabilities. Built to support multi-role access, scalable architecture, and seamless user experience.",
  
  technologies: [
    "React",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "WebSockets",
  ],
  
  features: [
    "Applicant Tracking System (ATS) with candidate pipeline management",
    "Real-time interview system with video and chat support",
  ],
  
  // category: "Full-Stack Development",
  // type: "product",
  
  icon: <Code2 className="w-8 h-8" />,
  
  gradient: "from-indigo-500 via-purple-500 to-pink-500",
  bgPattern: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]",
  
  liveUrl: "https://vertechie.com", // update if needed
  githubUrl: "https://github.com/your-repo-link"
},
  {
  id: 2,
  title: "E-Commerce Platform",
  description: "A complete e-commerce web application designed to provide a seamless online shopping experience with dynamic product management, cart functionality, and secure user authentication.",
  
  technologies: [
    "React",
    "JavaScript",
    "Redux",
    "MUI",
    "Bootstrap",
    "Django",
    "REST API"
  ],
  
  features: [
    "Dynamic product listing with category and filter options",
    "Add to cart, quantity management, and checkout flow",
  ],
  
  // category: "Full-Stack Development",
  // type: "product",
  
  icon: <ShoppingCart className="w-8 h-8" />,
  
  gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  bgPattern: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]",
  
  liveUrl: "https://your-ecommerce-live-link.com",
  githubUrl: "https://github.com/your-repo-link"
},
{
  id: 3,
  title: "Profile Score Calculator",
  description: "A smart profile evaluation system designed to analyze candidate information and generate a score based on predefined criteria such as skills, experience, education, and profile completeness. It helps streamline shortlisting by providing a structured and data-driven scoring approach.",
  
  technologies: [
    "Python",
    "Django",
    "TypeScript",
    "Tailwind CSS",
    "REST API"
  ],
  
  features: [
    "Automated profile scoring based on custom evaluation criteria",
    "Profile completeness analysis for better candidate assessment",
  ],
  
  // category: "Frontend Development",
  // type: "analytics",
  
  icon: <BarChart3 className="w-8 h-8" />,
  
  gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
  bgPattern: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]",
  
  liveUrl: "https://your-live-link.com",
  githubUrl: "https://github.com/your-repo-link"
},
{
  id: 4,
  title: "Event & Wedding Hall Booking System",
  description: "A modern and responsive website developed for a wedding hall business to showcase services, gallery, and booking details. Designed to enhance online presence and provide users with a smooth browsing experience.",
  
  technologies: [
    "Laravel",
    "JavaScript",
    "PHP",
    "CPanel",
    "Tailwind CSS",
  ],
  
  features: [
    "SEO-friendly structure for better visibility",
    "Optimized UI for fast loading and smooth navigation"
  ],
  
  category: "Frontend Development",
  type: "website",
  
  icon: <Globe className="w-8 h-8" />,
  
  gradient: "from-amber-500 via-orange-500 to-rose-500",
  bgPattern: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]",
  
  liveUrl: "https://your-avanti-link.com",
  githubUrl: "https://github.com/your-repo-link"
},
{
  id: 5,
  title: "Business Website Solutions",
  description: "A professional business website built to showcase products and services for a window solutions company, focusing on clean UI, responsive design, and improved customer engagement.",
  
  technologies: [
    "Laravel",
    "JavaScript",
    "PHP",
    "CPanel",
    "Tailwind CSS",
  ],
  
  features: [
    "Responsive layout across all devices",
    "Separate admin panel for easy content management"
  ],
  
  category: "Frontend Development",
  type: "website",
  
  icon: <Building2 className="w-8 h-8" />,
  
  gradient: "from-green-500 via-emerald-500 to-teal-500",
  bgPattern: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]",
  
  liveUrl: "https://your-greenwindows-link.com",
  githubUrl: "https://github.com/your-repo-link"
},
{
  id: 6,
  title: "3D Interactive Website",
  subtitle: "Immersive Modern Web Experience",
  description: "A visually engaging 3D website built to deliver an immersive user experience through interactive animations, smooth transitions, and modern frontend design. The project focuses on combining creative visuals with responsive performance for a unique digital experience.",
  
  technologies: [
    "Html5",
    "TypeScript",
    "Three.js",
    "React Three Fiber",
    "Tailwind CSS",
    "Framer Motion"
  ],
  
  features: [
    "Interactive 3D elements and immersive visual experience",
    "Smooth animations and modern page transitions",
  ],
  
  // category: "Frontend Development",
  // type: "creative",
  
  icon: <Cuboid className="w-8 h-8" />,
  
  gradient: "from-cyan-500 via-blue-500 to-violet-500",
  bgPattern: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]",
  
  liveUrl: "https://your-3d-website-link.com",
  githubUrl: "https://github.com/your-repo-link"
}
];

interface ProjectCardProps {
  project: Project;
  isActive: boolean;
  onClick: () => void;
}

const ProjectCard = ({ project, isActive, onClick }: ProjectCardProps) => {
  return (
    <motion.div
      layout
      className={`relative cursor-pointer group transition-all duration-500 ${
        isActive ? "scale-[1.02]" : "scale-100 hover:scale-[1.02]"
      }`}
      onClick={onClick}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.96 }}
    >
      <div
        className={`
        relative overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-500
        ${isActive
          ? `bg-gradient-to-br ${project.gradient} p-[1px] border-white/30 shadow-2xl shadow-emerald-500/60 scale-[1.02] -translate-y-2`
          : "bg-black/40 border-white/5 hover:border-emerald-500/30 hover:bg-black/60 shadow-xl"
        }`}
      >
        <div className="relative h-full rounded-3xl bg-black/80 p-6 backdrop-blur-sm">
          
          {/* Icon */}
          <div
            className={`
            inline-flex p-3 rounded-2xl mb-4
            bg-gradient-to-br ${project.gradient} text-white shadow-lg
          `}
          >
            {project.icon}
          </div>

          {/* Content */}
          <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
          {project.subtitle && (
            <p className="text-sm font-medium text-gray-300 mb-3">{project.subtitle}</p>
          )}
          <p className={`text-gray-400 text-sm leading-relaxed mb-4 ${isActive ? "" : "line-clamp-3"}`}>
            {project.description}
          </p>

          {/* Category */}
          <div className="text-xs text-gray-500 font-medium mb-4">
            {project.category}
          </div>

          {/* Tech stack preview */}
          <div className="flex flex-wrap gap-1 mb-4">
            {project.technologies.slice(0, 3).map((tech: string, i: number) => (
              <span key={i} className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 &&
              (isActive ? (
                project.technologies.slice(3).map((tech: string, i: number) => (
                  <motion.span
                    key={`${tech}-${i}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * i }}
                    className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300"
                  >
                    {tech}
                  </motion.span>
                ))
              ) : (
                <span className="text-xs px-2 py-1 bg-white/5 rounded-full text-gray-500">
                  +{project.technologies.length - 3} more
                </span>
              ))}
          </div>

          {!isActive && (
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium text-emerald-300/90">
                View more
              </span>
              <motion.div
                animate={{ rotate: 0 }}
                transition={{ duration: 0.3 }}
                className="text-emerald-300"
              >
                <Play className="w-4 h-4 rotate-90" />
              </motion.div>
            </div>
          )}

          <AnimatePresence initial={false}>
            {isActive && (
              <motion.div
                key="expanded-content"
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="overflow-hidden border-t border-white/10"
              >
                <div className="grid grid-cols-1 gap-6 pt-6">
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-lg font-semibold text-white">
                      <div className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-400" />
                      Key Features
                    </h4>
                    <div className="space-y-3">
                      {project.features.map((feature: string, i: number) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + i * 0.06 }}
                          className="flex items-start gap-3"
                        >
                          <div
                            className={`
                              mt-2 h-2 w-2 flex-shrink-0 rounded-full
                              bg-gradient-to-r ${project.gradient}
                            `}
                          />
                          <span className="leading-relaxed text-gray-300">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* <div className="flex flex-wrap gap-4">
                    <motion.a
                      href={project.liveUrl}
                      className={`
                        inline-flex items-center gap-3 rounded-2xl px-6 py-3 font-semibold
                        bg-gradient-to-r ${project.gradient} text-white shadow-lg
                      `}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(event) => event.stopPropagation()}
                    >
                      {/* <Play className="w-5 h-5" />
                      {project.type === "coding" ? "Live Demo" : "Learn More"} 
                    </motion.a>

                  </div> */}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hover overlay */}
          <div
            className={`
            absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-30 transition-all duration-500
            bg-gradient-to-br ${project.gradient} mix-blend-overlay
          `}
          />
          <div
            className={`
            absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700
            bg-gradient-to-t from-emerald-500/20 via-transparent to-transparent
          `}
          />
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeProject, setActiveProject] = useState(projectsData[0].id);

  return (
    <section id="projects" ref={ref} className="section-container relative py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-forest-950/20 to-black -z-10" />
      <div className="relative">
        {/* Enhanced background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl animate-float-delay" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-emerald-500/5 via-transparent to-transparent rounded-full animate-pulse" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iNyIgY3k9IjciIHI9IjEiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
          

            <h2 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-6">
              My Projects
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
             A journey through development and innovation, where each project reflects a challenge solved with creativity and technical expertise.
              </p>
          </motion.div>

          {/* Project navigation */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {projectsData.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isActive={activeProject === project.id}
                onClick={() =>
                  setActiveProject((current) => (current === project.id ? 0 : project.id))
                }
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
