"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-12 text-center gradient-text">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="glass p-8 rounded-3xl"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  I'm a Full Stack Developer who transforms complex problems into elegant, 
                  user-centric solutions. Currently pursuing Computer Science at Chandigarh University, 
                  I specialize in building secure, scalable web applications that deliver real value.
                </p>
                <p>
                  My approach combines technical precision with creative problem-solving. 
                  From architecting end-to-end encrypted chat systems to developing intelligent 
                  feedback portals, I focus on creating applications that solve genuine challenges.
                </p>
                <p>
                  I thrive in the intersection of frontend elegance and backend robustness, 
                  leveraging modern technologies to build products that users love and businesses trust.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              {[
                { label: "Problem Solver", value: "Complex challenges excite me" },
                { label: "Fast Learner", value: "Adapting to new tech stacks quickly" },
                { label: "Quality Focused", value: "Clean code, optimal performance" },
                { label: "User-Centric", value: "Building for real people, real needs" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="glass p-6 rounded-2xl card-hover"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {item.label}
                  </h3>
                  <p className="text-gray-400">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
