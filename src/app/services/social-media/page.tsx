"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/SectionWrapper";
import StarBorderButton from "@/components/StarBorderButton";

const DomeGallery = dynamic(() => import("@/components/animations/tsx/Dome"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-50 rounded-3xl animate-pulse" />,
});

const CurvedLoop = dynamic(
  () => import("@/components/animations/tsx/curvedtext"),
  { ssr: false },
);

const socialImages = Array.from({ length: 12 }, (_, i) => ({
  src: `/social/${i + 8}.webp`,
  alt: `Social media work ${i + 1}`,
}));

const platforms = [
  "Instagram",
  "Facebook",
  "LinkedIn",
  "YouTube",
  "TikTok",
  "The Branding Friend",
  "Google Search",
  "Pinterest",
];

const process = [
  {
    step: "01",
    title: "Audit & Research",
    desc: "Deep dive into your brand, competitors, and target audience.",
  },
  {
    step: "02",
    title: "Content Strategy",
    desc: "Custom calendar with post types, themes, and hashtag strategy.",
  },
  {
    step: "03",
    title: "Content Creation",
    desc: "Professional graphics, reels, stories, and caption writing.",
  },
  {
    step: "04",
    title: "Publishing & Engagement",
    desc: "Scheduled posting and active community management.",
  },
];

export default function SocialMediaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 px-6 bg-gradient-to-b from-pink-50/50 to-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Social Media <span className="gradient-text">Management</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 max-w-2xl mx-auto"
          >
            We craft scroll-stopping content, build engaged communities, and
            turn followers into loyal customers.
          </motion.p>
        </div>
      </section>

      {/* Description */}
      <SectionWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Build a Brand That{" "}
              <span className="gradient-text">Stands Out Online</span>
            </h2>
            <div className="space-y-4">
              <p className="text-gray-500 leading-relaxed text-base md:text-lg">
                Over 4.9 billion people use social media every day — and your
                potential customers are scrolling right now. We help businesses
                cut through the noise with data-driven social media marketing
                that builds brand awareness, drives real engagement, and turns
                followers into paying customers.
              </p>
              <p className="text-gray-500 leading-relaxed text-base md:text-lg">
                Whether it&apos;s high-performing Instagram reels, targeted
                Facebook and Google ad campaigns, LinkedIn thought leadership,
                or YouTube content strategy — our team creates platform-specific
                content tailored to your industry, audience, and business goals.
                No templates. No guesswork. Just results.
              </p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl"
          >
            <Image
              src="/socialHeader.webp"
              alt="Social media marketing strategy by The Branding Friend"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Platforms Marquee */}
      <SectionWrapper>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">
            Platforms We <span className="gradient-text">Master</span>
          </h2>
        </div>
        <CurvedLoop
          marqueeText={platforms.map((p) => `  ◆ ${p}  `).join("")}
          curveAmount={0}
          speed={1.5}
          direction="left"
          interactive={false}
        />
      </SectionWrapper>

      {/* Portfolio Gallery */}
      <SectionWrapper className="bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-gray-500 mt-3">
            A showcase of our social media work across different brands.
          </p>
        </div>
        <div className="relative w-full h-[350px] sm:h-[450px] md:h-[600px]">
          <DomeGallery images={socialImages} grayscale={false} />
        </div>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper>
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Our <span className="gradient-text">Process</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {process.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="relative p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-violet-100 group-hover:scale-110 transition-all duration-300">
                <span className="text-lg font-bold text-violet-600">
                  {item.step}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-violet-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 md:p-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Grow Your Social Presence?
          </h2>
          <p className="text-gray-300 mb-8 max-w-lg mx-auto">
            Let&apos;s create a social media strategy that puts your brand in
            front of the right audience.
          </p>
          <StarBorderButton href="/#contact" variant="primary">
            Get Started Today
          </StarBorderButton>
        </div>
      </section>
    </>
  );
}
