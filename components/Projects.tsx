"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PROJECTS = [
  { src: "/kitchens/project-1.jpg", alt: "מטבח כהה של סמגל עם אי ועץ בבית לקוח" },
  { src: "/kitchens/project-2.jpg", alt: "מטבח של סמגל עם משטח שחור וחזיתות עץ, מואר באור יום" },
  { src: "/kitchens/project-3.jpg", alt: "מטבח מסדרון בהיר של סמגל עם קרמיקה לבנה" },
  { src: "/kitchens/project-4.jpg", alt: "מטבח לבן של סמגל עם אי שיש ונברשות" },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black text-center text-balance mb-4 text-ink-950"
        >
          מטבחים שתכננו ללקוחות.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl sm:text-2xl text-ink-500 text-center mb-14"
        >
          כל אחד מהם תוכנן מאפס, לבית אחד.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-card"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href="#final-cta"
            className="inline-flex items-center gap-2 text-lg font-bold text-samgal
              hover:text-samgal-light transition-colors group"
          >
            רוצים מטבח כזה? בואו לאולם התצוגה בחיפה
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
          </a>
        </div>
      </div>
    </section>
  );
}
