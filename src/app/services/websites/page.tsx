"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import StarBorderButton from "@/components/StarBorderButton";
import Image from "next/image";

const BounceCards = dynamic(
  () => import("@/components/animations/tsx/BounceCards"),
  {
    ssr: false,
    loading: () => (
      <div className="h-96 bg-gray-50 rounded-3xl animate-pulse" />
    ),
  },
);

const CurvedLoop = dynamic(
  () => import("@/components/animations/tsx/curvedtext"),
  { ssr: false },
);

const features = [
  {
    title: "Custom Design",
    description:
      "Unique, pixel-perfect designs tailored to your brand identity — no templates.",
    icon: "🎨",
  },
  {
    title: "Responsive",
    description:
      "Perfectly optimized for every screen size — mobile, tablet, and desktop.",
    icon: "📱",
  },
  {
    title: "SEO Optimized",
    description:
      "Built with search engines in mind — meta tags, schema, sitemaps, and more.",
    icon: "🔍",
  },
  {
    title: "Fast Performance",
    description:
      "Lightning-fast load times with optimized assets and modern frameworks.",
    icon: "⚡",
  },
  {
    title: "Secure & Reliable",
    description: "SSL, regular updates, and secure hosting for peace of mind.",
    icon: "🔒",
  },
  {
    title: "Analytics Ready",
    description:
      "Integrated tracking to measure visitor behavior and conversions.",
    icon: "📊",
  },
];

const techStack = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "Node.js",
  "WordPress",
  "Shopify",
  "Framer Motion",
  "GSAP",
  "The Branding Friend",
  "Google Search",
];

export default function WebsitesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 px-6 bg-gradient-to-b from-sky-50/50 to-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Website <span className="gradient-text">Development</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 max-w-2xl mx-auto"
          >
            Beautiful, fast, and conversion-focused websites that make a lasting
            first impression.
          </motion.p>
        </div>
      </section>

      {/* What You Get */}
      <SectionWrapper>
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
            What&apos;s Included
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            What You <span className="gradient-text">Get</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="relative p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-violet-100 group-hover:scale-110 transition-all duration-300">
                <span className="text-xl">{feature.icon}</span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-violet-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Portfolio */}
      <SectionWrapper className="bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-gray-500 mt-3">
            Websites that look great and perform even better.
          </p>
        </div>

        {/* Mobile: vertical scroll grid */}
        <div className="block sm:hidden">
          <div className="grid grid-cols-2 gap-4 px-2">
            {[
              {
                src: "/Website/Sonya-decor.webp",
                link: "https://decorembysonyamehta.com/",
              },
              {
                src: "/Website/vasoobamboo.webp",
                link: "https://www.vasoobambooarts.in/",
              },
              { src: "/Website/vihara.webp", link: "https://vihaara.org/" },
              {
                src: "/Website/layers.webp",
                link: "https://www.layersclothing.in/",
              },
              {
                src: "/Website/dailymobdesign.webp",
                link: "https://dailymobdesign.com/",
              },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl overflow-hidden border-2 border-white shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src={item.src}
                    alt={`Portfolio ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: BounceCards */}
        <div className="hidden sm:flex justify-center overflow-hidden">
          <BounceCards
            images={[
              "/Website/Sonya-decor.webp",
              "/Website/vasoobamboo.webp",
              "/Website/vihara.webp",
              "/Website/layers.webp",
              "/Website/dailymobdesign.webp",
            ]}
            links={[
              "https://decorembysonyamehta.com/",
              "https://www.vasoobambooarts.in/",
              "https://vihaara.org/",
              "https://www.layersclothing.in/",
              "https://dailymobdesign.com/",
            ]}
            containerWidth={700}
            containerHeight={400}
            enableHover
            transformStyles={[
              "rotate(10deg) translate(-170px)",
              "rotate(5deg) translate(-85px)",
              "rotate(-3deg)",
              "rotate(-10deg) translate(85px)",
              "rotate(2deg) translate(170px)",
            ]}
          />
        </div>
      </SectionWrapper>

      {/* Tech Stack */}
      <SectionWrapper>
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold">
            Tech <span className="gradient-text">Stack</span>
          </h2>
        </div>
        <CurvedLoop
          marqueeText={techStack.map((t) => `  ◆ ${t}  `).join("")}
          curveAmount={0}
          speed={1.5}
          direction="left"
          interactive={false}
        />
      </SectionWrapper>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 md:p-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Build Your Dream Website
          </h2>
          <p className="text-gray-300 mb-8 max-w-lg mx-auto">
            From concept to launch — we handle everything so you can focus on
            your business.
          </p>
          <StarBorderButton href="/#contact" variant="primary">
            Start Your Project
          </StarBorderButton>
        </div>
      </section>
    </>
  );
}
