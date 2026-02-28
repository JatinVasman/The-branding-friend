"use client";

import SectionWrapper from "@/components/SectionWrapper";
import Stepper, { Step } from "@/components/animations/tsx/stepper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We learn about your brand, goals, audience, and competition through an in-depth consultation.",
    icon: "🔍",
  },
  {
    step: "02",
    title: "Strategy",
    description:
      "We craft a tailored marketing strategy with clear milestones, KPIs, and a roadmap for success.",
    icon: "📋",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "Our team brings the strategy to life with premium content, campaigns, and technical implementations.",
    icon: "🚀",
  },
  {
    step: "04",
    title: "Optimization",
    description:
      "We continuously monitor, analyze, and refine to maximize results and ROI.",
    icon: "📊",
  },
];

export default function HowWeWorkSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper>
      <div ref={ref}>
        <div className="text-center mb-16 relative z-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-semibold text-violet-600 uppercase tracking-wider"
          >
            Our Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3"
          >
            How We <span className="gradient-text">Work</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-lg mx-auto relative z-10"
        >
          <Stepper
            initialStep={1}
            backButtonText="Previous"
            nextButtonText="Next Step"
          >
            {steps.map((item) => (
              <Step key={item.step}>
                <div className="text-center py-4">
                  <span className="text-4xl mb-4 block">{item.icon}</span>
                  <span className="text-xs font-bold text-violet-600 uppercase tracking-widest block mb-2">
                    Step {item.step}
                  </span>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-sm mx-auto">
                    {item.description}
                  </p>
                </div>
              </Step>
            ))}
          </Stepper>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
