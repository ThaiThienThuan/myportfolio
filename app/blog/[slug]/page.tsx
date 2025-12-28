"use client"

import { motion } from "framer-motion"
import { Clock, ArrowLeft, Tag } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"
import { ContentFrame } from "@/components/content-frame"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { use } from "react"

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = use(params)
  const post = blogPosts.find((p) => p.slug === slug)
  const { language } = useI18n()

  if (!post) {
    return (
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Blog Post Not Found</h1>
          <Link href="/blog" className="text-primary hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="pt-32 pb-24 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mb-8">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-mono uppercase tracking-wider">
              {language === "vi" ? "Quay lại" : "Back"}
            </span>
          </Link>

          <div className="border-l-4 border-primary pl-6 mb-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              {language === "vi" ? post.titleVi : post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground font-mono">
              <span>{post.date}</span>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readingTime} min</span>
              </div>
              <span className="text-primary/60 text-xs uppercase tracking-widest px-2 py-1 border border-primary/20 bg-primary/5">
                {post.category}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <ContentFrame variant="default" className="prose-like mb-12">
            <div className="prose dark:prose-invert max-w-none px-4 py-2">
              {(() => {
                // Tách nội dung thành các khối lớn dựa trên Header hoặc Code Block
                // Regex này giúp giữ nguyên vẹn khối code từ ``` đến ```
                const blocks = post.content.split(/(\n?```(?:[a-z]*)\n[\s\S]*?\n?```\n?)/g);

                return blocks.map((block, i) => {
                  const trimmed = block.trim();
                  if (!trimmed) return null;

                  // 1. Xử lý Code Block
                  if (trimmed.startsWith("```")) {
                    const lines = trimmed.split("\n");
                    // Bỏ dòng đầu (```js) và dòng cuối (```)
                    const code = lines.slice(1, -1).join("\n");
                    return (
                      <pre key={i} className="bg-muted border border-border rounded-lg p-4 overflow-x-auto my-6 font-mono text-sm">
                        <code className="text-foreground">{code}</code>
                      </pre>
                    );
                  }

                  // 2. Xử lý các dòng văn bản bên trong khối không phải code
                  return trimmed.split("\n").map((line, lineIdx) => {
                    const text = line.trim();
                    if (!text) return null;

                    if (text.startsWith("## ")) {
                      return <h2 key={`${i}-${lineIdx}`} className="text-2xl font-bold mt-10 mb-4 text-primary">{text.replace("## ", "")}</h2>;
                    }
                    if (text.startsWith("### ")) {
                      return <h3 key={`${i}-${lineIdx}`} className="text-xl font-bold mt-8 mb-3">{text.replace("### ", "")}</h3>;
                    }

                    // Văn bản thường
                    return (
                      <p key={`${i}-${lineIdx}`} className="leading-relaxed mb-4 text-foreground/90">
                        {text}
                      </p>
                    );
                  });
                });
              })()}
            </div>
          </ContentFrame>
        </motion.div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <ContentFrame variant="minimal" className="mb-12">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <div
                    key={tag}
                    className="inline-flex items-center gap-2 text-xs px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded uppercase tracking-wider"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </div>
                ))}
              </div>
            </ContentFrame>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}>
          <ContentFrame variant="highlight" className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              {language === "vi" ? "Bài viết khác" : "More Articles"}
            </p>
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all">
              <span className="text-sm font-mono uppercase tracking-wider">
                {language === "vi" ? "Xem tất cả bài viết" : "View all articles"}
              </span>
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </Link>
          </ContentFrame>
        </motion.div>
      </div>
    </main>
  )
}
