"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { Code, Zap, Shield } from "lucide-react"
import { ContentFrame } from "@/components/content-frame"

export default function AboutPage() {
  const { t } = useI18n()

  return (
    <main className="pt-32 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight border-l-4 border-primary pl-4 mb-8 uppercase">
            {t("about.title")}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl"
        >
          <ContentFrame variant="default" className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-primary uppercase tracking-wider">{t("about.subtitle")}</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{t("about.description")}</p>
          </ContentFrame>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12"
        >
          <ContentFrame variant="highlight" className="p-4">
            <div className="text-primary font-bold text-2xl">5</div>
            <div className="text-[10px] uppercase tracking-widest opacity-60">{t("about.yearsXp")}</div>
          </ContentFrame>
          <ContentFrame variant="highlight" className="p-4">
            <div className="text-primary font-bold text-2xl">3</div>
            <div className="text-[10px] uppercase tracking-widest opacity-60">{t("about.nodesLinked")}</div>
          </ContentFrame>
          <ContentFrame variant="highlight" className="p-4">
            <div className="text-primary font-bold text-2xl">HUTECH</div>
            <div className="text-[10px] uppercase tracking-widest opacity-60">Đại học</div>
          </ContentFrame>
        </motion.div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12"
        >
          <ContentFrame variant="highlight">
            <h2 className="text-2xl font-bold mb-6 text-primary uppercase tracking-wider flex items-center gap-3">
              <Code className="h-6 w-6" />
              {t("about.philosophy")}
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg whitespace-pre-line">
              {t("about.philosophy.text")}
            </p>
          </ContentFrame>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: Zap,
              title: "Bền bỉ",
              titleEn: "Persistence",
              desc: "Luôn hướng đến tốt đẹp hơn",
              descEn: "Always striving for better",
            },
            {
              icon: Shield,
              title: "Trách nhiệm",
              titleEn: "Responsibility",
              desc: "100% với mọi thứ tôi làm",
              descEn: "100% for everything I do",
            },
            {
              icon: Code,
              title: "Thoải mái",
              titleEn: "Comfort",
              desc: "Yêu thích sự đơn giản",
              descEn: "Prefer simplicity",
            },
          ].map((value, i) => (
            <ContentFrame key={i} variant="default" className="group hover:border-primary/60 transition-colors">
              <value.icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold mb-2 uppercase text-base tracking-widest">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.desc}</p>
            </ContentFrame>
          ))}
        </motion.div>
      </div>
    </main>
  )
}
