"use client";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub } from "react-icons/fi";
import { TbFileCv } from "react-icons/tb";

type AudienceType = "anyone" | "recruiters";

interface IntroSectionProps {
  selectedAudience: AudienceType;
}

const audienceContent = {
  anyone: {
    description: (
      <>
        I’m a{" "}
        <span className="hover:text-[#61DAFB] transition-colors cursor-default">
          Full Stack Developer
        </span>{" "}
        who’s absolutely crazy about{" "}
        <span className="hover:text-[#c79f1a] transition-colors cursor-default">
          Web3
        </span>{" "}
        . I love turning ambitious ideas into{" "}
        <span className="hover:text-[#00ADD8] transition-colors cursor-default">
          scalable products
        </span>{" "}
        from sleek{" "}
        <span className="hover:text-[#3178C6] transition-colors cursor-default">
          TypeScript
        </span>{" "}
        apps to{" "}
        <span className="hover:text-[#f59e0b] transition-colors cursor-default">
          blockchain
        </span>{" "}
        solutions. Building the future of the internet isn’t just my work it’s
        what keeps me up at night <br />
        <span>(in the best way).</span>
      </>
    ),
    skills: [
      <a
        key="resume"
        href="https://github.com/LingwalAnkit"
        className="hover:text-[#fefeff] transition-colors text-4xl flex items-center gap-2 mt-8"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>To Github</span>
        <FiGithub />
      </a>,
    ],
  },

  recruiters: {
    description: (
      <>
        Software Developer with 3+ years of experience delivering{" "}
        <span className="hover:text-[#61DAFB] transition-colors cursor-default">
          React
        </span>
        /
        <span className="hover:text-[#000000] transition-colors cursor-default">
          Next.js
        </span>{" "}
        frontends and{" "}
        <span className="hover:text-[#00ADD8] transition-colors cursor-default">
          Go
        </span>
        /
        <span className="hover:text-[#ab9637] transition-colors cursor-default">
          Javascript
        </span>{" "}
        backends. Skilled in{" "}
        <span className="hover:text-[#3178C6] transition-colors cursor-default">
          TypeScript
        </span>
        ,{" "}
        <span className="hover:text-[#f59e0b] transition-colors cursor-default">
          Solidity
        </span>
        , and cloud platforms. I’ve built secure APIs, optimized database
        performance, and shipped apps used by{" "}
        <span className="hover:text-[#fefeff] transition-colors cursor-default">
          real users at scale
        </span>
        .
      </>
    ),
    skills: [
      <a
        key="resume"
        href="https://drive.google.com/file/d/1ZiKy1QHHBy6SiEzKNZ88cA076hmAZRUJ/view?usp=sharing"
        className="hover:text-[#fefeff] transition-colors text-4xl flex items-center gap-2 mt-8"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Download Resume</span>
        <TbFileCv />
      </a>,
    ],
  },
};

export default function IntroSection({ selectedAudience }: IntroSectionProps) {
  return (
    <section
      id="intro"
      className="min-h-screen px-4 md:px-24 py-16 md:py-0 md:ml-16 
                 flex items-center justify-center text-center -mt-24"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-5xl w-full flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedAudience}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-3xl md:text-4xl text-[#fefeff] leading-tight max-w-3xl mx-auto text-center">
              {audienceContent[selectedAudience].description}
            </p>
            <div className="flex gap-4 flex-wrap justify-center mt-6">
              {audienceContent[selectedAudience].skills.map((skill, index) => (
                <span key={index} className="text-sm text-[#969696]">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
