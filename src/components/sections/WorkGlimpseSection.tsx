"use client";

import dynamic from "next/dynamic";
import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const Folder = dynamic(() => import("@/components/animations/tsx/Folder"), {
  ssr: false,
});

const services = [
  {
    label: "Social Media",
    href: "/services/social-media",
    icon: "📱",
    count: "18+ Projects",
  },
  {
    label: "Websites",
    href: "/services/websites",
    icon: "🌐",
    count: "5+ Projects",
  },
];

function PaperCard({ service }: { service: (typeof services)[number] }) {
  return (
    <Link
      href={service.href}
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col items-center justify-center w-full h-full gap-1 hover:scale-105 transition-transform"
    >
      <span className="text-lg">{service.icon}</span>
      <span className="text-[7px] font-bold text-gray-800 leading-tight text-center">
        {service.label}
      </span>
      <span className="text-[5px] text-gray-400">{service.count}</span>
    </Link>
  );
}

export default function WorkGlimpseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="work">
      <div ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-semibold text-violet-600 uppercase tracking-wider"
          >
            Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3"
          >
            A Glimpse of <span className="gradient-text">Our Work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-500 mt-4 max-w-xl mx-auto"
          >
            Click the folder to explore our work across Social Media & Websites.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
          style={{ paddingTop: "80px", paddingBottom: "40px" }}
        >
          <Folder
            color="#4F3AE0"
            size={2}
            items={services.map((s) => (
              <PaperCard key={s.label} service={s} />
            ))}
          />
          <p className="text-sm text-gray-400 mt-16">
            Click to open &middot; Pick a service to explore
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
