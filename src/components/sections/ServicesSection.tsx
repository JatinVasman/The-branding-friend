"use client";

import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const coreServices = [
  {
    title: "Social Media Management",
    description:
      "End-to-end social media strategy, content creation, and community management that grows your audience and drives engagement.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 4V2m0 2a2 2 0 100 4m0-4a2 2 0 110 4m10-4V2m0 2a2 2 0 100 4m0-4a2 2 0 110 4M3 20v-2a4 4 0 014-4h2m8 0h2a4 4 0 014 4v2M12 14a4 4 0 100-8 4 4 0 000 8z"
        />
      </svg>
    ),
    href: "/services/social-media",
    price: "₹4,999/mo",
    color: "from-pink-500 to-rose-500",
    bgLight: "bg-pink-50",
  },
  {
    title: "Website Development",
    description:
      "Custom, responsive websites built with modern tech that convert visitors into customers — from landing pages to full platforms.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
    href: "/services/websites",
    price: "₹9999",
    color: "from-violet-600 to-purple-400",
    bgLight: "bg-violet-50",
  },
  {
    title: "CRM Solutions",
    description:
      "Streamline your customer relationships with smart CRM setup, automation workflows, and data-driven pipeline management.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    ),
    href: "/services/crm",
    price: "₹9,999",
    color: "from-purple-400 to-fuchsia-400",
    bgLight: "bg-purple-50",
  },
];

const additionalServices = [
  { name: "Data Analytics", icon: "📊" },
  { name: "Graphic & Poster Design", icon: "🎨" },
  { name: "Presentation Design", icon: "📑" },
  { name: "Logo Design", icon: "✏️" },
  { name: "Video Editing", icon: "🎬" },
  { name: "UGC Videos", icon: "📱" },
  { name: "Brochure Design", icon: "📰" },
  { name: "WhatsApp Business Setup", icon: "💬" },
  { name: "Google Business Setup", icon: "🔍" },
];

function ServiceCard({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="services-marquee-card">
      <span className="services-marquee-card-icon">{icon}</span>
      <span className="services-marquee-card-name">{name}</span>
    </div>
  );
}

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const marqueeItems = [...additionalServices, ...additionalServices];

  return (
    <SectionWrapper id="services">
      <div ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-semibold text-violet-600 uppercase tracking-wider"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3"
          >
            Services That <span className="gradient-text">Deliver Results</span>
          </motion.h2>
        </div>

        {/* Core Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {coreServices.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
            >
              <div className="relative h-full p-8 rounded-3xl border border-gray-100 bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1 overflow-hidden group">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`}
                />
                <div
                  className={`w-14 h-14 rounded-2xl ${service.bgLight} flex items-center justify-center mb-6 text-gray-700 group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-violet-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <span className="text-xs text-gray-400">
                  Starting from{" "}
                  <span className="font-semibold text-gray-700">
                    {service.price}
                  </span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Also Available — Single-line Infinite Marquee with Boxes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-center text-lg font-semibold text-gray-400 mb-8">
            Also Available
          </h3>
          <div className="services-marquee-wrapper">
            <div className="services-marquee-track">
              {marqueeItems.map((service, i) => (
                <ServiceCard
                  key={`${service.name}-${i}`}
                  name={service.name}
                  icon={service.icon}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
