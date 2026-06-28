"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { useState } from "react";

type Project = {
  title: string;
  description: string;
  tech: string[];
  category: string;
  github: string;
  live: string | null;
  gradient: string;
  emoji: string;
};

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeFilter, setActiveFilter] = useState("All");

  const projects: Project[] = [
    {
      title: "Hospital Management System",
      description:
        "A full-stack HMS that digitizes patient records, appointment scheduling, doctor management, billing, and reports — streamlining end-to-end hospital workflows.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      category: "Web App",
      github: "https://github.com/VanshikaChaudhary12/Hospital-Management-System",
      live: "https://hospital-management-system-6jbs.vercel.app/",
      gradient: "from-cyan-500 to-blue-600",
      emoji: "🏥",
    },
    {
      title: "Online Voting System",
      description:
        "A secure, transparent digital voting platform with real-time results, voter authentication, and tamper-proof ballot management for elections of any scale.",
      tech: ["React", "Node.js", "MongoDB", "JWT", "Socket.io"],
      category: "Web App",
      github: "https://github.com/VanshikaChaudhary12/online-voting-system",
      live: "https://online-voting-system-roan.vercel.app/",
      gradient: "from-violet-500 to-purple-600",
      emoji: "🗳️",
    },
    {
      title: "ExamGenAI",
      description:
        "An AI-powered exam generator that creates customized question papers from topics and difficulty levels, saving educators hours of manual paper-setting.",
      tech: ["React", "Google Gemini AI", "Node.js", "PDF Generation", "Tailwind"],
      category: "AI/ML",
      github: "https://github.com/VanshikaChaudhary12/ExamGenAI-main",
      live: "https://exam-gen-ai-main.vercel.app/",
      gradient: "from-amber-500 to-orange-600",
      emoji: "🤖",
    },
    {
      title: "Interactive Calendar",
      description:
        "A dynamic, event-driven calendar app with drag-and-drop scheduling, recurring events, color-coded categories, and a clean modern UI for productivity.",
      tech: ["React", "TypeScript", "date-fns", "Framer Motion", "CSS Modules"],
      category: "Tools",
      github: "https://github.com/VanshikaChaudhary12/interactive-calender",
      live: "https://interactive-calender-ten.vercel.app/",
      gradient: "from-emerald-500 to-teal-600",
      emoji: "📅",
    },
    {
      title: "Fake News Detection",
      description:
        "ML-powered system that analyzes news articles using NLP techniques to identify and flag potentially false information with confidence scores.",
      tech: ["Python", "TensorFlow", "NLP", "Flask", "React"],
      category: "AI/ML",
      github: "https://github.com/VanshikaChaudhary12/Fake-News-detection",
      live: "https://fake-news-detection-fp2j.onrender.com/",
      gradient: "from-green-500 to-teal-500",
      emoji: "📰",
    },
    {
      title: "Secure Chat",
      description:
        "End-to-end encrypted real-time chat application with zero-knowledge architecture ensuring complete message privacy and secure communication.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB", "Encryption"],
      category: "Web App",
      github: "https://github.com/VanshikaChaudhary12/Secure-Chat",
      live: "https://secure-chat-eight-eosin.vercel.app/",
      gradient: "from-blue-500 to-purple-600",
      emoji: "🔒",
    },
    {
      title: "Feedback Portal",
      description:
        "Comprehensive feedback management system with analytics dashboard, helping organizations collect and analyze structured feedback with actionable insights.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Chart.js"],
      category: "Web App",
      github: "https://github.com/VanshikaChaudhary12/feedback-portal",
      live: "https://feedback-portal-theta.vercel.app",
      gradient: "from-pink-500 to-orange-500",
      emoji: "💬",
    },
  ];

  const filters = ["All", "Web App", "AI/ML", "Tools"];
  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-5xl font-bold mb-4 text-center gradient-text"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Featured Projects
        </motion.h2>
        <motion.p
          className="text-center text-gray-400 mb-10 text-lg"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          A collection of {projects.length} projects spanning full-stack web apps and AI/ML systems
        </motion.p>

        {/* Filter Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "glass text-gray-400 hover:text-white hover:bg-white/10"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filtered.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                className="glass rounded-3xl card-hover flex flex-col overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                {/* Card Header */}
                <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} />

                <div className="p-7 flex flex-col flex-1">
                  {/* Emoji + Category */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{project.emoji}</span>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${project.gradient} text-white`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 leading-tight">{project.title}</h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium hover:bg-white/10 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm hover:bg-white/10 transition-all flex-1 justify-center"
                      whileHover={{ scale: 1.04 }}
                    >
                      <FiGithub /> Code
                    </motion.a>
                    {project.live ? (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.gradient} rounded-full text-sm font-semibold hover:shadow-lg transition-all flex-1 justify-center`}
                        whileHover={{ scale: 1.04 }}
                      >
                        <FiExternalLink /> Live Demo
                      </motion.a>
                    ) : (
                      <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm opacity-50 flex-1 justify-center">
                        <FiExternalLink /> Coming Soon
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
