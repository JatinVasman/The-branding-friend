"use client";

import { useParams } from "next/navigation";
import { blogs } from "@/data/blogs";
import { motion } from "framer-motion";
import Link from "next/link";

export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <section className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-3xl font-bold mb-4">Blog Post Not Found</h1>
        <p className="text-gray-500 mb-8">
          The blog post you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/blogs"
          className="text-violet-600 font-medium hover:underline"
        >
          ← Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              href="/blogs"
              className="text-sm text-violet-600 hover:underline mb-6 inline-block"
            >
              ← Back to Blog
            </Link>
            <span className="block text-xs font-semibold text-violet-600 uppercase tracking-wider mb-3">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="prose prose-gray prose-lg max-w-none
            prose-headings:font-bold prose-headings:text-gray-900
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-p:text-gray-600 prose-p:leading-relaxed
            prose-strong:text-gray-800
            prose-li:text-gray-600
            prose-a:text-violet-600 prose-a:no-underline hover:prose-a:underline"
        >
          {post.content.split("\n").map((line, i) => {
            const trimmed = line.trim();

            if (trimmed.startsWith("## ")) {
              return (
                <h2
                  key={i}
                  className="text-2xl font-bold mt-10 mb-4 text-gray-900"
                >
                  {trimmed.replace("## ", "")}
                </h2>
              );
            }

            if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
              return (
                <p key={i} className="font-semibold text-gray-800 mt-4 mb-1">
                  {trimmed.replace(/\*\*/g, "")}
                </p>
              );
            }

            if (trimmed.startsWith("**") && trimmed.includes("**")) {
              const parts = trimmed.split("**");
              return (
                <p key={i} className="text-gray-600 leading-relaxed mb-2">
                  {parts.map((part, j) =>
                    j % 2 === 1 ? (
                      <strong key={j} className="text-gray-800">
                        {part}
                      </strong>
                    ) : (
                      <span key={j}>{part}</span>
                    ),
                  )}
                </p>
              );
            }

            if (trimmed.startsWith("- ")) {
              return (
                <li key={i} className="text-gray-600 ml-4 mb-1 list-disc">
                  {trimmed.replace("- ", "")}
                </li>
              );
            }

            if (trimmed === "") {
              return <div key={i} className="h-3" />;
            }

            return (
              <p key={i} className="text-gray-600 leading-relaxed mb-3">
                {trimmed}
              </p>
            );
          })}
        </motion.article>

        {/* CTA */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Ready to Grow Your Business?
          </h3>
          <p className="text-gray-300 mb-6 max-w-md mx-auto">
            Let&apos;s discuss how The Branding Friend can help your brand
            achieve measurable growth.
          </p>
          <Link
            href="/#contact"
            className="inline-block px-8 py-3 rounded-full bg-white text-gray-900 font-semibold hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
