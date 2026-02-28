"use client";

import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const testimonials = [
  {
    name: "Rohit Sharma",
    role: "Owner, Taste of Punjab",
    category: "Social Media",
    rating: 5,
    text: "Honestly I was not sure about hiring anyone for social media because I thought nobody would understand a food business like mine. But these guys surprised me. The reels they made for my restaurant started getting actual walk-ins. One reel crossed 50k views and that week we had more dine-ins than the whole month before. Very happy with their work.",
  },
  {
    name: "Priya Malhotra",
    role: "Founder, Priya's Boutique",
    category: "Social Media",
    rating: 5,
    text: "Before working with Business Volunteers my Instagram was just sitting there with random posts. They gave it a proper look, started posting consistently, and within 2 months I started getting DMs from customers asking for prices. The content they create actually matches my brand. Plus they are very patient with changes which I really appreciate.",
  },
  {
    name: "Ankit Verma",
    role: "Director, FitZone Gym",
    category: "Social Media",
    rating: 5,
    text: "I tried running ads on my own and wasted almost 15-20k with zero results. Then I gave Business Volunteers a chance and they set up proper targeting, made good creatives, and I started getting 8-10 genuine leads daily. The best part is they actually track everything and show me what's working and what's not. Really professional team.",
  },
  {
    name: "Sonya Mehta",
    role: "Founder, Decor by Sonya Mehta",
    category: "Website",
    rating: 5,
    text: "I wanted a website that actually shows the quality of my interior design work and they absolutely nailed it. Every page feels premium, the photos are displayed beautifully, and clients have told me the website made them trust my brand before even meeting me. It has become my best marketing tool honestly. Worth every rupee.",
  },
  {
    name: "Vikram Joshi",
    role: "CEO, Vasoo Bamboo Arts",
    category: "Website",
    rating: 5,
    text: "We are a small artisan business and I was worried a website would be too expensive or too complicated for us. Business Volunteers made the whole process so easy. They understood our products, designed something clean and elegant, and even helped with the SEO. Now people find us on Google which was not happening before at all.",
  },
  {
    name: "Neha Kapoor",
    role: "Marketing Head, Layers Clothing",
    category: "Website",
    rating: 5,
    text: "Our old website looked outdated and was not mobile friendly at all. Business Volunteers redesigned the whole thing and now it loads fast, looks modern, and our online orders have gone up significantly. They also added proper product categories and a smooth checkout flow. The team is responsive and delivers on time which is rare these days.",
  },
  {
    name: "Dr. Manish Thakur",
    role: "Owner, PhysioLife Clinic",
    category: "Social Media",
    rating: 5,
    text: "I was getting most of my patients through word of mouth which is fine but very slow. Business Volunteers set up my Google profile properly, started running local ads, and created posts explaining common injuries and exercises. Within 3 months my daily appointments went from 5-6 to consistently 12-15. Patients tell me they found me on Instagram which never used to happen before.",
  },
  {
    name: "Dr. Kavita Rao",
    role: "Director, SmileCare Dental",
    category: "Social Media",
    rating: 5,
    text: "We had zero social media presence before. Business Volunteers started managing our Instagram and Facebook with before-after cases and patient education content. The response has been amazing. We get 20-25 enquiries per week now just from social media. They really understand how to market a medical practice without making it look salesy.",
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SectionWrapper>
      <div ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-semibold text-violet-600 uppercase tracking-wider"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3"
          >
            What Our <span className="gradient-text">Clients Say</span>
          </motion.h2>
        </div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-sm text-center">
                    {/* Category badge */}
                    <span className="inline-block px-3 py-1 text-xs font-semibold text-violet-600 bg-violet-50 rounded-full mb-4">
                      {t.category}
                    </span>

                    {/* Stars */}
                    <div className="flex justify-center gap-1 mb-6">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <svg
                          key={j}
                          className="w-5 h-5 text-amber-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    <blockquote className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 italic">
                      &ldquo;{t.text}&rdquo;
                    </blockquote>

                    <div>
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-purple-400 mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg">
                        {t.name[0]}
                      </div>
                      <div className="font-semibold text-gray-900">
                        {t.name}
                      </div>
                      <div className="text-sm text-gray-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  current === i
                    ? "bg-violet-600 w-8"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
