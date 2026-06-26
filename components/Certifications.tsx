"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiExternalLink, FiAward, FiDatabase, FiCloud, FiAward as FiCertificate } from "react-icons/fi";

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const certifications = [
    {
      title: "SQL: A Practical Introduction for Querying Databases",
      issuer: "IBM",
      icon: FiDatabase,
      color: "#0F62FE",
      link: "https://drive.google.com/file/d/1YRvYdJ4BScpidIXJrvdfZgq09CH-vpNx/view?usp=drive_link",
      skills: ["SQL", "Database Design", "Query Optimization"],
    },
    {
      title: "Introduction to Databases",
      issuer: "Meta",
      icon: FiDatabase,
      color: "#0668E1",
      link: "https://drive.google.com/file/d/1k4ZTDhUt5Ejeqml6Max5PDf4FSFuH6Ag/view?usp=drive_link",
      skills: ["Database Fundamentals", "Data Modeling", "RDBMS"],
    },
    {
      title: "Cloud Computing",
      issuer: "Industry Certified",
      icon: FiCloud,
      color: "#00A4EF",
      link: "https://drive.google.com/file/d/1DtnEPve4pjeLYIEf1AqGa7CN8LqoQYb_/view?usp=drive_link",
      skills: ["Cloud Architecture", "AWS", "Deployment"],
    },
  ];

  return (
    <section id="certifications" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-5xl font-bold mb-16 text-center gradient-text"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="glass p-8 rounded-3xl card-hover group"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-white/5">
                  <cert.icon size={40} style={{ color: cert.color }} />
                </div>
                <FiAward size={32} className="text-primary" />
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>
              
              <p className="text-gray-400 mb-6">{cert.issuer}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <motion.a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
                whileHover={{ x: 5 }}
              >
                View Credential <FiExternalLink />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
