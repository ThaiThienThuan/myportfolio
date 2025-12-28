"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { Clock, ArrowRight } from "lucide-react"
import { ContentFrame } from "@/components/content-frame"
import Link from "next/link"
import { blogPosts } from "@/lib/blog-data"

export default function BlogPage() {
  const { t, language } = useI18n()

  return (
    <main className="pt-32 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight border-l-4 border-primary pl-4 mb-4 uppercase">
            {t("blog.title")}
          </h1>
          <p className="text-muted-foreground ml-6 mb-16">{t("blog.subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <ContentFrame variant="default" className="group hover:border-primary/60 h-full">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[10px] px-3 py-1 bg-primary/10 border border-primary/20 text-primary uppercase tracking-wider">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>
                      {post.readingTime} {t("blog.minuteRead")}
                    </span>
                  </div>
                </div>

                <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {language === "vi" ? post.titleVi : post.title}
                </h2>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {language === "vi" ? post.descriptionVi : post.description}
                </p>

                <div className="flex items-center justify-between">
                  <time className="text-xs text-muted-foreground font-mono">{post.date}</time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-2 text-sm text-primary font-mono uppercase tracking-wider hover:gap-3 transition-all"
                  >
                    {t("blog.readMore")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ContentFrame>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  )
}
