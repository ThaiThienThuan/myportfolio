"use client"

import { motion } from "framer-motion"
import { Terminal, Code, Zap, Globe, Github, Mail, Phone, Play, FileText, Linkedin } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { ContentFrame } from "@/components/content-frame"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { portfolioData } from "@/lib/portfolio-data"

export default function Home() {
  const { t, language } = useI18n()
  const [showVideo, setShowVideo] = useState(false)

  return (
    <main className="pt-16">
      <section id="home" className="flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <div className="max-w-5xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Avatar - Left side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center md:justify-end"
            >
              <ContentFrame variant="highlight" className="w-full max-w-md">
                <div className="aspect-square overflow-hidden rounded-sm relative">
                  <Image
                    src="/avatar.jpg"
                    alt={portfolioData.personal.name}
                    width={500}
                    height={500}
                    className="object-cover w-full h-full"
                    priority
                  />
                  <motion.div
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    className="absolute inset-0 border-2 border-primary/30"
                  />
                </div>
              </ContentFrame>
            </motion.div>

            {/* Text - Right side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center md:text-left space-y-8"
            >
              <ContentFrame variant="highlight">
                <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-foreground mb-6">
                  {portfolioData.personal.name}
                </h1>
                <p className="text-2xl md:text-3xl text-primary font-mono tracking-widest neon-glow mb-6">
                  {language === "vi" ? portfolioData.personal.slogan_vi : portfolioData.personal.slogan}
                </p>
              </ContentFrame>

              <ContentFrame variant="minimal" className="text-left md:text-left">
                <div className="text-primary text-xs font-mono mb-3 uppercase tracking-tighter">{t("home.status")}</div>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  {language === "vi" ? portfolioData.personal.bio_vi : portfolioData.personal.bio_en}
                </p>
              </ContentFrame>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <button
                  onClick={() => setShowVideo(true)}
                  className="px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider flex items-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  {language === "vi" ? "Xem Demo" : "View Demo"}
                </button>
                <Link
                  href="/projects"
                  className="px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider flex items-center gap-2"
                >
                  <Terminal className="w-4 h-4" />
                  {t("terminal.projects")}
                </Link>
                <Link
                  href="/resume"
                  className="px-6 py-3 bg-primary text-background hover:bg-primary/80 transition-all font-bold uppercase text-sm tracking-wider flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  {language === "vi" ? "CV" : "Resume"}
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 justify-center md:justify-start pt-4">
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-primary text-primary hover:bg-primary hover:text-background transition-all"
                  title="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-primary text-primary hover:bg-primary hover:text-background transition-all"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="p-3 border border-primary text-primary hover:bg-primary hover:text-background transition-all"
                  title="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href={`tel:${portfolioData.personal.zalo}`}
                  className="p-3 border border-primary text-primary hover:bg-primary hover:text-background transition-all"
                  title="Zalo"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="mt-20"
        >
          <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Video Demo Section */}
      {showVideo && (
        <section id="video-demo" className="py-20 px-4 bg-background/50 border-y border-primary/10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-between items-center mb-6">
                <ContentFrame variant="highlight">
                  <h2 className="text-3xl font-bold tracking-tight uppercase">
                    {language === "vi" ? "Demo Video - 3MAN Real Estate" : "Demo Video - 3MAN Real Estate"}
                  </h2>
                </ContentFrame>
                <button
                  onClick={() => setShowVideo(false)}
                  className="text-primary hover:text-primary/70 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
              <div className="aspect-video bg-black rounded-sm overflow-hidden border border-primary/20">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/BhdJwbUWNnc"
                  title="3MAN Real Estate Platform Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Skills Preview */}
      <section id="skills" className="py-32 px-4 border-y border-primary/10">
        <div className="max-w-6xl mx-auto">
          <ContentFrame variant="highlight" className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-center uppercase">{t("skills.title")}</h2>
          </ContentFrame>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Code, title: "Frontend", desc: portfolioData.skills.frontend.en },
              { icon: Terminal, title: "Backend", desc: portfolioData.skills.backend.en },
              { icon: Zap, title: "Database", desc: portfolioData.skills.database.en },
              { icon: Globe, title: "Integrations", desc: portfolioData.skills.integrations.en },
            ].map((skill, i) => (
              <ContentFrame key={i} variant="default" className="group hover:border-primary/60 transition-colors p-8">
                <skill.icon className="h-10 w-10 text-primary mb-6 group-hover:scale-125 transition-transform" />
                <h3 className="font-bold mb-3 uppercase text-base tracking-widest">{skill.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{skill.desc}</p>
              </ContentFrame>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 scroll-mt-16">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          <ContentFrame variant="highlight">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6">{t("contact.title")}</h2>
            <p className="text-lg md:text-xl text-muted-foreground">{t("contact.description")}</p>
          </ContentFrame>

          <div className="flex flex-col sm:flex-row justify-center gap-6 flex-wrap">
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-base tracking-wider flex items-center justify-center gap-3"
            >
              <Mail className="h-6 w-6" />
              Email
            </a>
            <a
              href={`tel:${portfolioData.personal.zalo}`}
              className="px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-base tracking-wider flex items-center justify-center gap-3"
            >
              <Phone className="h-6 w-6" />
              Zalo
            </a>
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-base tracking-wider flex items-center justify-center gap-3"
            >
              <Github className="h-6 w-6" />
              GitHub
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary text-background hover:bg-primary/80 transition-all font-bold uppercase text-base tracking-wider flex items-center justify-center gap-3"
            >
              <Linkedin className="h-6 w-6" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
