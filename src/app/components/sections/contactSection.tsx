"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="min-h-screen px-4 md:px-24 py-16 md:py-32 md:ml-16 flex items-center justify-center"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl w-full flex justify-center"
      >
        <div className="space-y-8 max-w-2xl text-center">
          <Image
            src="https://res.cloudinary.com/dvufcaqt1/image/upload/v1756060941/Adobe_Express_-_file_1_kkhsgw.png"
            alt="Ankit Lingwal"
            width={450}
            height={450}
            className="mb-8 mx-auto"
          />
          <p className="text-xl md:text-xl text-[#fefeff] underline">
            ankitlingwal090@gmail.com
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="relative">
              <div className="w-2 h-2 bg-[#fefeff] rounded-full animate-pulse"></div>
              <div className="absolute top-0 left-0 w-2 h-2 bg-[#154f35] rounded-full animate-[ping_1.5s_ease-in-out_infinite] opacity-90"></div>
            </div>
            <p className="text-l text-[#969696]">
              Looking for new opportunities.
            </p>
          </div>
          <div className="flex justify-center gap-8 pt-8">
            <a
              href="https://github.com/LingwalAnkit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#fefeff] hover:text-[#6a5acd] transition-colors duration-300 text-3xl"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ankit-singh-lingwal-9b18472aa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#fefeff] hover:text-[#0A66C2] transition-colors duration-300 text-3xl"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://x.com/Lambda_f1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#fefeff] hover:text-[#1DA1F2] transition-colors duration-300 text-3xl"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
