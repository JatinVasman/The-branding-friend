"use client";

import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Heart, Shield, Rocket } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Affordable Excellence",
    desc: "Premium quality creative work at prices that make sense for growing businesses and startups.",
  },
  {
    icon: Heart,
    title: "Passion-Driven",
    desc: "We treat every project as our own, putting the same energy and care into your brand as we would ours.",
  },
  {
    icon: Shield,
    title: "Reliable & Timely",
    desc: "We respect deadlines and deliver what we promise. Clear communication, no surprises.",
  },
  {
    icon: Rocket,
    title: "Growth-Focused",
    desc: "Every decision we make is aimed at growing your business — from strategy to execution.",
  },
];

export default function WhyChooseUsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper className="bg-gray-50">
      <div ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-semibold text-violet-600 uppercase tracking-wider"
          >
            The Difference
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3"
          >
            Why Choose <span className="gradient-text">Us</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.8,
                  delay: i * 0.12,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="group p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:shadow-violet-100/50 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-2xl bg-violet-50 border border-violet-100 flex items-center justify-center mb-5 group-hover:bg-violet-100 group-hover:border-violet-200 group-hover:shadow-lg group-hover:shadow-violet-100/50 transition-all duration-500">
                  <Icon size={24} className="text-violet-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-violet-600 transition-colors duration-300">
                  {f.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
