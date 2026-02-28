"use client";

import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="about">
      <div
        ref={ref}
        className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
      >
        {/* Text */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold text-violet-600 uppercase tracking-wider"
          >
            About Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6 leading-tight"
          >
            Your Trusted Partner in{" "}
            <span className="gradient-text">Digital Growth</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 leading-relaxed mb-6"
          >
            At The Branding Friend, we don&apos;t just market — we build lasting
            brand identities. Our team combines creative strategy with
            data-driven execution to help businesses of all sizes thrive in the
            digital landscape.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-500 leading-relaxed"
          >
            From startups to established enterprises, we tailor our approach to
            meet your unique goals — because your brand deserves more than
            generic solutions.
          </motion.p>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Decorative circles */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-sky-50 to-emerald-50 animate-spin-slow" />
            </div>
            <div className="absolute inset-4 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-sky-100/50 to-cyan-100/50" />
            </div>
            <div className="absolute inset-8 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-white shadow-xl flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="relative w-20 h-20 mx-auto mb-2">
                    <Image
                      src="/logo.png"
                      alt="The Branding Friend Logo"
                      fill
                      className="object-contain"
                      style={{ filter: "invert(1) brightness(0.3)" }}
                    />
                  </div>
                  <div className="text-sm text-gray-400 font-medium">
                    Building Brands
                    <br />
                    Since Day One
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            {["Social", "Web", "CRM", "Design"].map((text, i) => (
              <motion.div
                key={text}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
                className="absolute bg-white rounded-xl shadow-lg px-3 py-2 text-xs font-medium text-gray-600 border border-gray-100"
                style={{
                  top: `${15 + (i % 2) * 65}%`,
                  left: i < 2 ? "-5%" : "auto",
                  right: i >= 2 ? "-5%" : "auto",
                }}
              >
                {text}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
