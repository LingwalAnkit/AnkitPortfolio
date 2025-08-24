"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function BackgroundSection() {
  return (
    <section
      id="background"
      className="min-h-screen px-4 md:px-24 py-16 md:py-32 md:ml-16 flex items-center justify-center"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl w-full flex items-center justify-center"
      >
        <div className="flex flex-col mx-auto items-center justify-center">
          <h2 className="text-4xl md:text-7xl font-medium mb-8 max-w-2xl text-center">
            Background.
          </h2>

          {/* Waysorted */}
          <div className="flex flex-col items-center mt-20 mb-6">
            <Image
              src="https://res.cloudinary.com/dvufcaqt1/image/upload/v1751023682/Mask_group_1_ihq7jo.svg"
              alt="Waysorted Logo"
              height={180}
              width={180}
            />
            <div className="space-y-4 max-w-2xl text-center mt-6">
              <p className="font-mono text-md font-semibold text-[#969696]">
                Waysorted
              </p>
              <h3 className="text-4xl font-medium text-[#fefeff]">
                Plugin Developer
              </h3>
              <p className="text-sm text-[#fefeff]">
                July–Present&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2025&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Delhi
              </p>
              <ul className="flex flex-col items-center space-y-2 text-md text-[#969696]">
                <p>Designed and developed custom Figma plugins</p>
                <p>
                  Built both UI and backend components for smooth integration
                </p>
                <p>Explored the Figma Plugin API extensively</p>
                <p>Improved user experience with intuitive plugin features</p>
              </ul>
            </div>
          </div>

          {/* IPU IIF */}
          <div className="flex flex-col items-center mt-8">
            <Image
              src="https://res.cloudinary.com/dvufcaqt1/image/upload/v1755672939/20250820_1110_Logo_Enhancement_remix_01k32zrypvf22adt7qn32sgwzz-removebg-preview_rjjmty.png"
              alt="IPU IIF"
              height={120}
              width={120}
            />
            <div className="space-y-4 max-w-2xl text-center -mt-4">
              <p className="font-mono text-md font-semibold text-[#969696]">
                IPU IIF
              </p>
              <h3 className="text-4xl font-medium text-[#fefeff]">
                Software Developer
              </h3>
              <p className="text-sm text-[#fefeff]">
                Jan–Present&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2025&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Remote
              </p>

              <div className="flex flex-col items-center space-y-2 text-md text-[#969696]">
                <p>
                  Developed scalable web apps using Next.js, TypeScript, Prisma,
                  and Express
                </p>
                <p>
                  Designed and executed backend architectures improving
                  efficiency by 30%
                </p>
                <p>Built and optimized RESTful APIs, reducing response times</p>
                <p>
                  Collaborated with cross-functional teams to enhance system
                  reliability
                </p>
              </div>
            </div>
          </div>

          {/* AuthorityMartMedia */}
          <div className="flex flex-col items-center mt-20">
            <Image
              src="https://res.cloudinary.com/dvufcaqt1/image/upload/v1755679326/20250820_1409_White_Text_Transformation_remix_01k339zpq7fvnaryzdn39c296e_eeekc8.png"
              alt="AuthorityMartMedia"
              height={120}
              width={120}
            />
            <div className="space-y-4 max-w-2xl text-center mt-6">
              <p className="font-mono text-md font-semibold text-[#969696]">
                AuthorityMartMedia
              </p>
              <h3 className="text-4xl font-medium text-[#fefeff]">
                Full Stack Developer
              </h3>
              <p className="text-sm text-[#fefeff]">
                April–June&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2025&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Remote
              </p>
              <ul className="flex flex-col items-center space-y-2 text-md text-[#969696]">
                <p>Built a MailVerify tool with a user-friendly interface</p>
                <p>
                  Integrated third-party services (Zapier, Mailchimp, Moosend)
                </p>
                <p>
                  Led frontend development and collaborated on backend
                  integration
                </p>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
