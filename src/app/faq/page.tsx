"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";

const faqCategories = [
  {
    category: "About Us",
    questions: [
      {
        q: "What is your motive?",
        a: "The Branding Friend started with the aim to support small businesses and startups and help them grow strong. In the beginning, we worked as a hobby and did not charge anything. Now we charge a very basic and affordable amount so we can continue helping more businesses. Our pricing is simple — even a small kirana store can easily take our services.",
      },
      {
        q: "What does The Branding Friend do?",
        a: "We help businesses grow online. We manage social media, create websites, run online ads, improve SEO, design creatives, and help generate leads and sales.",
      },
      {
        q: "Who can work with The Branding Friend?",
        a: "Any small business, startup, shop owner, or growing brand can work with us. Whether you run a restaurant, clinic, boutique, gym, or any other business — we have solutions for you.",
      },
      {
        q: "How is The Branding Friend different from other agencies?",
        a: "We focus on affordability without compromising quality. Unlike big agencies, we give personal attention to every client, understand their unique needs, and deliver results that actually matter — more customers, more sales, more growth.",
      },
    ],
  },
  {
    category: "Services",
    questions: [
      {
        q: "How do you help in social media?",
        a: "We create posts, reels, and graphics. We manage your pages, run ad campaigns, increase engagement, and help you get more followers and inquiries.",
      },
      {
        q: "Do you create websites?",
        a: "Yes, we design simple, professional, and mobile-friendly websites that build trust and help convert visitors into customers.",
      },
      {
        q: "Do you offer CRM solutions?",
        a: "Yes, we set up and manage CRM systems that help you track customer data, automate follow-ups, run birthday and festival campaigns, and analyze customer behavior — all to boost retention and repeat business.",
      },
      {
        q: "Can you help with Google and WhatsApp Business setup?",
        a: "Absolutely! We help you set up and optimize your Google Business Profile so customers can find you easily, and configure WhatsApp Business with automated replies, catalogs, and quick responses.",
      },
      {
        q: "How long does it take to see results?",
        a: "Social media typically shows noticeable engagement improvements within 4-6 weeks. Websites are delivered in 2-4 weeks. CRM setups are usually completed within 1-2 weeks. Results vary based on your industry and goals.",
      },
    ],
  },
  {
    category: "Pricing & Policy",
    questions: [
      {
        q: "What are your payment terms?",
        a: "We take 50% payment in advance and 50% after the work is completed.",
      },
      {
        q: "What if I don't like the work?",
        a: "Customer satisfaction is important to us. If you don't love the work or in any condition feel unhappy, we will refund your amount.",
      },
      {
        q: "Is there a free consultation?",
        a: "Yes! We offer a completely free initial consultation to understand your business, goals, and challenges before recommending any service or plan.",
      },
      {
        q: "Do you offer discounts for long-term plans?",
        a: "Yes, we offer special pricing for 3-month and 6-month plans. Long-term clients also get priority support and additional services at no extra cost.",
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden hover:border-gray-200 transition-colors">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-800 pr-4">{q}</span>
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 text-gray-400 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg"
          >
            Everything you need to know about our services.
          </motion.p>
        </div>
      </section>

      {/* FAQ Sections */}
      <div className="max-w-3xl mx-auto px-6 pb-20">
        {faqCategories.map((cat, ci) => (
          <SectionWrapper
            key={cat.category}
            delay={ci * 0.1}
            className="!px-0 !py-8"
          >
            <h2 className="text-xl font-bold mb-6 text-gray-800">
              {cat.category}
            </h2>
            <div className="space-y-3">
              {cat.questions.map((item) => (
                <FAQItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </SectionWrapper>
        ))}
      </div>
    </>
  );
}
