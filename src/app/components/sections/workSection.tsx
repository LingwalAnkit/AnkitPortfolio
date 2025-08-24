"use client";
import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";

const workProjects = [
  {
    title: "Cross-Chain Fund Transfer Bridge",
    description: [
      "Built a cross-chain bridge for seamless fund transfers between EVM blockchains",
      "Developed Solidity smart contracts using Foundry for secure operations",
      "Implemented backend microservices with Golang for scalability",
      "Integrated Web3.js to connect blockchain with web2 interfaces",
    ],
    tags: ["Solidity", "Foundry", "Golang", "Web3.js", "EVM-compatible chains"],
    link: "https://github.com/LingwalAnkit/Bridge-Contract",
    platforms: [{ icon: FiGithub, color: "#4285F4" }],
  },
  {
    title: "Figma OAuth Integration with Google (PKCE)",
    description: [
      "Implemented Google OAuth 2.0 (PKCE flow) for Figma plugin authentication",
      "Created popup-based OAuth to bypass iframe restrictions",
      "Used window.postMessage for secure token transfer",
      "Added real-time polling for instant authentication detection",
    ],
    tags: ["Figma Plugin API", "Google OAuth 2.0", "PKCE", "JavaScript"],
    link: "https://github.com/LingwalAnkit/figma-OAuth",
    platforms: [{ icon: FiGithub, color: "#4285F4" }],
  },
  {
    title: "Blockchain-Based Perishable Goods Freshness Tracking",
    description: [
      "Developed blockchain platform for tracking perishable goods lifecycle",
      "Integrated IoTeX Layer 1 for IoT sensor data (temperature, ethylene, etc.)",
      "Built backend for automated blockchain transactions with optimized gas fees",
      "Calculated AI-driven freshness score from real-time environmental data",
    ],
    tags: ["IoTeX", "Solidity", "WebSockets", "Node.js", "React"],
    link: "https://github.com/LingwalAnkit/sparkathonPresentable",
    platforms: [{ icon: FiGithub, color: "#4285F4" }],
  },
];

export default function WorkSection() {
  return (
    <section
      id="work"
      className="min-h-screen px-4 md:px-24 py-16 md:py-32 md:ml-16 flex items-center justify-center"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl flex items-center justify-center"
      >
        <div className="flex items-center justify-center min-h-screen ">
          <div className="md:col-span-2 md:col-start-2">
            <h2 className="text-4xl md:text-7xl font-medium mb-8 max-w-2xl text-center">
              Work.
            </h2>
            <div className="grid gap-8 md:gap-16 max-w-2xl">
              {workProjects.map((project, index) => (
                <motion.div
                  key={index}
                  className="group"
                  whileHover={{ y: -10 }}
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 md:p-8 border border-[#969696] rounded-lg hover:border-[#969696] transition-colors relative"
                  >
                    <h3 className="text-xl md:text-2xl font-medium mb-4">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#fefeff] mb-6">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {project.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="text-sm text-[#969696]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2">
                      {project.platforms.map((Platform, i) => (
                        <Platform.icon
                          key={i}
                          className="text-xl"
                          style={
                            Platform.color ? { color: Platform.color } : {}
                          }
                        />
                      ))}
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
