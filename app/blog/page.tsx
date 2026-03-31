"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { ContentFrame } from "@/components/content-frame"
import { blogPosts, BlogCategory } from "@/lib/blog-posts"
import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const { t, language } = useI18n()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "all">("all")

  const categories: { id: BlogCategory | "all"; label: string; label_vi: string }[] = [
    { id: "all", label: "All Posts", label_vi: "Tất cả bài viết" },
    { id: "javascript", label: "JavaScript & Projects", label_vi: "JavaScript & Dự Án" },
    { id: "experience", label: "Sharing Experience", label_vi: "Chia Sẻ Kinh Nghiệm" },
  ]

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      // Filter by category
      if (selectedCategory !== "all" && post.category !== selectedCategory) {
        return false
      }

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        const title = language === "vi" ? post.title_vi : post.title_en
        const description = language === "vi" ? post.description_vi : post.description_en

        return title.toLowerCase().includes(query) || description.toLowerCase().includes(query)
      }

      return true
    })
  }, [searchQuery, selectedCategory, language])

  return (
    <main className="pt-20">
      <section className="min-h-screen px-4 py-20">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <ContentFrame variant="highlight" className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
                {t("blog.title")}
              </h1>
            </ContentFrame>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              {t("blog.subtitle")}
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <ContentFrame variant="default" className="p-0 overflow-hidden">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-primary/50" />
                <input
                  type="text"
                  placeholder={t("blog.search")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 bg-transparent border-none outline-none text-base text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </ContentFrame>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-6 py-3 font-bold uppercase text-sm tracking-wider transition-all ${
                    selectedCategory === cat.id
                      ? "bg-primary text-background"
                      : "border-2 border-primary text-primary hover:bg-primary hover:text-background"
                  }`}
                >
                  {language === "vi" ? cat.label_vi : cat.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="space-y-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={`/blog/${post.slug}`}>
                    <ContentFrame
                      variant="default"
                      className="group cursor-pointer hover:border-primary/60 transition-colors p-8 md:p-10"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-mono border border-primary/30 rounded-sm">
                              {post.category === "javascript"
                                ? language === "vi"
                                  ? "JavaScript & Dự Án"
                                  : "JavaScript & Projects"
                                : language === "vi"
                                  ? "Chia Sẻ Kinh Nghiệm"
                                  : "Experience"}
                            </span>
                            {post.featured && (
                              <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-mono border border-primary/40 rounded-sm">
                                Featured
                              </span>
                            )}
                          </div>

                          <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                            {language === "vi" ? post.title_vi : post.title_en}
                          </h3>

                          <p className="text-base md:text-lg text-muted-foreground mb-6">
                            {language === "vi" ? post.description_vi : post.description_en}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-6">
                            {post.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs text-primary/70 font-mono border-b border-primary/30"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-6 border-t border-primary/10">
                        <div className="text-sm text-muted-foreground font-mono">
                          <span>{post.date}</span>
                          <span className="mx-3 text-primary/30">•</span>
                          <span>
                            {post.readTime} {t("blog.minuteRead")}
                          </span>
                        </div>
                        <div className="px-4 py-2 bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider group-hover:bg-primary group-hover:text-background transition-all">
                          {t("blog.readMore")}
                        </div>
                      </div>
                    </ContentFrame>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ContentFrame variant="default" className="p-12 text-center">
                <p className="text-xl text-muted-foreground mb-4">{t("blog.noResults")}</p>
                <button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("all")
                  }}
                  className="px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider"
                >
                  {language === "vi" ? "Xóa Bộ Lọc" : "Clear Filters"}
                </button>
              </ContentFrame>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  )
}
