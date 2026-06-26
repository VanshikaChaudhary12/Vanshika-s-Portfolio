"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Building scalable solutions that matter.";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      <div className="mesh-gradient absolute inset-0 opacity-30" />
      
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          {/* Left: Text Content */}
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="text-primary text-lg mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I&apos;m
            </motion.p>
            
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 gradient-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Vanshika
            </motion.h1>
            
            <motion.h2
              className="text-3xl md:text-4xl font-semibold text-gray-300 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Full Stack Developer
            </motion.h2>
            
            <motion.p
              className="text-xl text-gray-400 mb-12 h-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {text}
              <span className="animate-pulse">|</span>
            </motion.p>
            
            <motion.div
              className="flex gap-4 justify-center md:justify-start mb-10 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <motion.a
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full font-semibold hover:shadow-2xl hover:shadow-primary/50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
              <motion.a
                href="https://drive.google.com/file/d/1Iib48pzPNXHErY13K1YDNXEklDqnPtEF/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 glass rounded-full font-semibold hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download CV
              </motion.a>
            </motion.div>
            
            <motion.div
              className="flex gap-6 justify-center md:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              {[
                { icon: FiGithub, href: "https://github.com/VanshikaChaudhary12" },
                { icon: FiLinkedin, href: "https://www.linkedin.com/in/vanshika-latiyan-20103528b/" },
                { icon: FiMail, href: "mailto:vanshikalatiyan40@gmail.com" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-full hover:bg-white/10 transition-all"
                  whileHover={{ y: -5 }}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Profile Photo */}
          <motion.div
            className="flex-shrink-0 flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Outer glow ring */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent blur-2xl opacity-40"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                style={{ margin: "-16px" }}
              />

              {/* Spinning gradient border */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #7c3aed, #ec4899, #06b6d4, #7c3aed)",
                  inset: "-4px",
                  borderRadius: "9999px",
                }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
              />

              {/* Profile image container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#0d0d1a] shadow-2xl z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/vanshika.jpg"
                  alt="Vanshika - Full Stack Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating badge: React */}
              <motion.div
                className="absolute -top-4 -right-4 glass px-3 py-1.5 rounded-full text-xs font-bold text-primary border border-primary/30 z-20"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              >
                ⚛️ React
              </motion.div>

              {/* Floating badge: Node.js */}
              <motion.div
                className="absolute -bottom-4 -left-6 glass px-3 py-1.5 rounded-full text-xs font-bold text-secondary border border-secondary/30 z-20"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
              >
                🟢 Node.js
              </motion.div>

              {/* Floating badge: MongoDB */}
              <motion.div
                className="absolute top-1/2 -right-12 glass px-3 py-1.5 rounded-full text-xs font-bold text-accent border border-accent/30 z-20"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
              >
                🍃 MongoDB
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
      
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <FiArrowDown size={32} className="text-gray-500" />
      </motion.div>
    </section>
  );
}
