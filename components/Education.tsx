"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiAward } from "react-icons/fi";

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const education = [
    {
      degree: "Bachelor of Technology",
      field: "Computer Science and Engineering",
      institution: "Chandigarh University",
      period: "2023 - 2027",
      cgpa: "7.0 CGPA",
      highlights: [
        "Focus on Full Stack Development & Cloud Computing",
        "Active in technical clubs and hackathons",
        "Building real-world projects with modern tech stacks",
      ],
    },
    {
      degree: "12th Grade",
      field: "Science Stream",
      institution: "Mansarovar Public School",
      period: "2021 - 2022",
      highlights: [
        "Strong foundation in Mathematics and Computer Science",
      ],
    },
    {
      degree: "10th Grade",
      field: "Science Stream",
      institution: "Mahaveeri Devi Public School",
      period: "2019 - 2020",
      highlights: [
        "Developed early interest in programming and technology",
      ],
    },
  ];

  return (
    <section id="education" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-5xl font-bold mb-16 text-center gradient-text"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Education
        </motion.h2>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

          <div className="space-y-12">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="relative pl-20"
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.8 }}
              >
                <div className="absolute left-5 top-0 w-6 h-6 rounded-full bg-primary border-4 border-dark" />
                
                <div className="glass p-6 rounded-2xl card-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{edu.degree}</h3>
                      <p className="text-primary font-semibold">{edu.field}</p>
                    </div>
                    <span className="px-4 py-2 glass rounded-full text-sm">
                      {edu.period}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 mb-2">{edu.institution}</p>
                  {edu.cgpa && (
                    <p className="text-secondary font-semibold mb-4">{edu.cgpa}</p>
                  )}
                  
                  <ul className="space-y-2">
                    {edu.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-400">
                        <FiAward className="text-primary mt-1 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
