"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { blogs } from "@/data/blogs";

const categoryColors: Record<string, string> = {
  "Social Media": "bg-pink-50 text-pink-600 border-pink-100",
  "Web Development": "bg-sky-50 text-sky-600 border-sky-100",
  CRM: "bg-emerald-50 text-emerald-600 border-emerald-100",
  Branding: "bg-purple-50 text-purple-600 border-purple-100",
  Marketing: "bg-amber-50 text-amber-600 border-amber-100",
};

export default function BlogsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our <span className="gradient-text">Blog</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg"
          >
            Insights, tips, and guides to help your brand grow.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link href={`/blogs/${post.slug}`} className="block group">
                <article className="h-full p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  {/* Category */}
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mb-4 ${
                      categoryColors[post.category] ||
                      "bg-gray-50 text-gray-600 border-gray-100"
                    }`}
                  >
                    {post.category}
                  </span>

                  <h2 className="text-lg font-bold mb-2 group-hover:text-violet-600 transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
