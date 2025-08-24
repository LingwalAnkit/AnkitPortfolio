"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen px-4 md:px-24 py-16 md:py-32 md:ml-16"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl"
      >
        <h2 className="text-4xl md:text-7xl font-medium mb-16 ml-16">about.</h2>

        {/* First row */}
        <div className="grid md:grid-cols-3 gap-8 ml-8">
          <div className="md:col-span-1 md:col-start-2">
            <p className="text-sm text-[#fefeff] leading-relaxed">
              I’m <span className="font-semibold">Ankit Singh Lingwal</span>, a
              developer from India currently pursuing B.Tech at GGSIPU. I enjoy
              creating products that merge{" "}
              <span className="font-semibold">design and engineering</span>.
              With experience in React, Next.js, TypeScript, Go, and Solidity, I
              build software that is fast, reliable, and user-focused while
              exploring how Web3 can change the way people interact with
              technology.
            </p>
          </div>

          <div className="md:col-span-1 md:col-start-3 md:mt-32">
            <p className="text-sm text-[#fefeff] leading-relaxed">
              I’ve worked on projects ranging from{" "}
              <span className="font-semibold">
                blockchain-powered supply chain tracking
              </span>{" "}
              to custom Figma plugins and backend services. My focus is on
              solving real problems through practical solutions, whether that
              means writing secure APIs, deploying efficient smart contracts, or
              building intuitive user interfaces that bring ideas to life in
              fast-paced environments.
            </p>
          </div>
        </div>

        {/* Second row */}
        <div className="grid md:grid-cols-3 gap-8 mt-12 ml-8">
          <div className="md:col-span-1 md:col-start-2">
            <p className="text-sm text-[#fefeff] leading-relaxed">
              I’m deeply interested in{" "}
              <span className="font-semibold">
                system design and scalability
              </span>
              . Lately, I’ve been exploring concurrency in Golang, decentralized
              app architectures, and ways to integrate AI into existing
              platforms. I enjoy learning by building, experimenting with new
              tools, and tackling problems that force me to grow as both a
              developer and a thinker.
            </p>
          </div>

          <div className="md:col-span-1 md:col-start-3 md:mt-32">
            <p className="text-sm text-[#fefeff] leading-relaxed">
              Away from the screen, I like playing{" "}
              <span className="font-semibold">badminton</span>, composing music,
              and finding new creative outlets. These activities keep me
              balanced and often inspire fresh ideas for my projects. For me,
              building isn’t just a profession it’s a way of life where every
              skill, whether technical or creative, adds to the bigger picture.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
