"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { Code, Zap, Shield, Brain } from "lucide-react"
import { ContentFrame } from "@/components/content-frame"
import { portfolioData } from "@/lib/portfolio-data"
import Image from "next/image"

export default function AboutPage() {
  const { t, language } = useI18n()

  return (
    <main className="pt-24 pb-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight border-l-4 border-primary pl-6 mb-12 uppercase">
            {t("about.title")}
          </h1>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Avatar + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <ContentFrame variant="highlight" className="mb-8">
              <div className="aspect-square overflow-hidden rounded-sm">
                <Image
                  src="/avatar.jpg"
                  alt={portfolioData.personal.name}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                />
              </div>
            </ContentFrame>

            {/* Stats */}
            <div className="space-y-4">
              <ContentFrame variant="default" className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">2</div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">
                  {language === "vi" ? "Dự Án Chính" : "Major Projects"}
                </div>
              </ContentFrame>
              <ContentFrame variant="default" className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">4</div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">
                  {language === "vi" ? "Chứng Chỉ" : "Certificates"}
                </div>
              </ContentFrame>
              <ContentFrame variant="default" className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">HUTECH</div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">
                  {language === "vi" ? "Đại Học" : "University"}
                </div>
              </ContentFrame>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <ContentFrame variant="default" className="p-8 md:p-10 mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-primary uppercase tracking-wider">
                {language === "vi" ? "Giới Thiệu" : "Who I Am"}
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90 mb-6">
                {language === "vi" ? portfolioData.about.characteristics_vi[0].description : portfolioData.about.characteristics_en[0].description}
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90">
                {language === "vi" ? portfolioData.about.career_goal_vi : portfolioData.about.career_goal_en}
              </p>
            </ContentFrame>

            {/* Philosophy */}
            <ContentFrame variant="highlight" className="p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-primary uppercase tracking-wider flex items-center gap-4">
                <Brain className="h-8 w-8 flex-shrink-0" />
                {language === "vi" ? "Triết Lý Lập Trình" : "Programming Philosophy"}
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90">
                "{language === "vi" ? portfolioData.personal.slogan_vi : portfolioData.personal.slogan}"
              </p>
              <p className="text-base md:text-lg leading-relaxed text-foreground/80 mt-6">
                {language === "vi"
                  ? "Tôi tin rằng mỗi bước trong hành trình lập trình của mình phải vững chắc và có mục đích. Không phải về tốc độ, mà về sự bền bỉ và trách nhiệm với những gì mình làm."
                  : "I believe that each step in my programming journey must be solid and purposeful. It's not about speed, but about persistence and responsibility for what I do."}
              </p>
            </ContentFrame>
          </motion.div>
        </div>

        {/* Core Characteristics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-20"
        >
          <ContentFrame variant="highlight" className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
              {language === "vi" ? "Tính Cách Nổi Bật" : "Core Characteristics"}
            </h2>
          </ContentFrame>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(language === "vi"
              ? portfolioData.about.characteristics_vi
              : portfolioData.about.characteristics_en
            ).map((char, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              >
                <ContentFrame
                  variant="default"
                  className="group hover:border-primary/60 transition-colors h-full p-8 md:p-10"
                >
                  <div className="h-12 w-12 rounded-sm bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Code className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-4 uppercase tracking-widest">{char.title}</h3>
                  <p className="text-base md:text-lg leading-relaxed text-foreground/90">{char.description}</p>
                </ContentFrame>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <ContentFrame variant="highlight" className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
              {language === "vi" ? "Hành Trình Phát Triển" : "Development Journey"}
            </h2>
          </ContentFrame>

          <div className="space-y-6">
            <ContentFrame variant="default" className="p-8 md:p-10 border-l-4 border-primary">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold">{portfolioData.education.school}</h3>
                <span className="text-lg font-mono text-primary font-bold">{portfolioData.education.period}</span>
              </div>
              <p className="text-lg text-muted-foreground mb-4">{portfolioData.education.degree_en}</p>
              <p className="text-base md:text-lg text-foreground/90">
                {language === "vi"
                  ? "Chuyên ngành công nghệ phần mềm, hướng tới full-stack web development. GPA: "
                  : "Major in Software Engineering, focusing on full-stack web development. GPA: "}
                <span className="font-bold text-primary">{portfolioData.education.gpa}</span>
              </p>
            </ContentFrame>

            {portfolioData.projects.map((project, i) => (
              <ContentFrame key={project.id} variant="default" className="p-8 md:p-10 border-l-4 border-primary/50">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold">
                    {language === "vi" ? project.name_vi : project.name_en}
                  </h3>
                  <span className="text-lg font-mono text-primary font-bold">{project.period}</span>
                </div>
                <p className="text-lg text-muted-foreground mb-3">
                  {language === "vi" ? project.tagline_vi : project.tagline_en}
                </p>
                <p className="text-base md:text-lg text-foreground/90">
                  {language === "vi"
                    ? project.highlights_vi[0]
                    : project.highlights_en[0]}
                </p>
              </ContentFrame>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  )
}
