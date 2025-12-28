"use client"

import { motion } from "framer-motion"
import { Terminal, Code, Zap, Globe, Github, Mail, Phone } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { ContentFrame } from "@/components/content-frame"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  const { t } = useI18n()

  return (
    <main className="pt-16">
      <section id="home" className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="max-w-4xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Avatar - Left side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center md:justify-end"
            >
              <ContentFrame variant="highlight" className="w-full max-w-xs">
                <div className="aspect-square overflow-hidden rounded-sm">
                  <Image
                    src="/avatar.jpg"
                    alt="THÁI THIÊN THUẬN"
                    width={400}
                    height={400}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
              </ContentFrame>
            </motion.div>

            {/* Text - Right side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center md:text-left space-y-6"
            >
              <ContentFrame variant="highlight">
                <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-foreground mb-4">
                  {t("home.title")}
                </h1>
                <p className="text-lg md:text-xl text-primary font-mono tracking-widest neon-glow mb-4">
                  {t("home.tagline")}
                </p>
              </ContentFrame>

              <ContentFrame variant="minimal" className="text-left md:text-left">
                <div className="text-primary text-xs font-mono mb-2 uppercase tracking-tighter">{t("home.status")}</div>
                <p className="text-sm text-foreground/90 leading-relaxed">{t("home.description")}</p>
              </ContentFrame>

              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link
                  href="/about"
                  className="px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider"
                >
                  {t("nav.about")}
                </Link>
                <Link
                  href="/terminal"
                  className="px-6 py-3 bg-primary text-background hover:bg-primary/80 transition-all font-bold uppercase text-sm tracking-wider"
                >
                  {t("terminal.projects")}
                </Link>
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

      {/* Skills Preview */}
      <section id="skills" className="py-24 px-4 border-y border-primary/10">
        <div className="max-w-5xl mx-auto">
          <ContentFrame variant="highlight" className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-center uppercase">{t("skills.title")}</h2>
          </ContentFrame>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Code, title: "Frontend", titleVi: "Frontend", desc: "React, TypeScript, Tailwind" },
              { icon: Terminal, title: "Backend", titleVi: "Backend", desc: "Node.js, Express, Python" },
              { icon: Zap, title: "Database", titleVi: "Cơ sở dữ liệu", desc: "MySQL, Firebase, PostgreSQL" },
              { icon: Globe, title: "Tools", titleVi: "Công cụ", desc: "Git, AI, Next.js" },
            ].map((skill, i) => (
              <ContentFrame key={i} variant="default" className="group hover:border-primary/60 transition-colors">
                <skill.icon className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold mb-2 uppercase text-sm tracking-widest">{skill.title}</h3>
                <p className="text-xs text-muted-foreground">{skill.desc}</p>
              </ContentFrame>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 scroll-mt-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <ContentFrame variant="highlight">
            <h2 className="text-3xl font-bold tracking-tight uppercase mb-4">{t("contact.title")}</h2>
            <p className="text-muted-foreground">{t("contact.description")}</p>
          </ContentFrame>

          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <a
              href="mailto:thuankapa989@gmail.com"
              className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider flex items-center justify-center gap-2"
            >
              <Mail className="h-5 w-5" />
              Email
            </a>
            <a
              href="tel:0349371989"
              className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider flex items-center justify-center gap-2"
            >
              <Phone className="h-5 w-5" />
              Gọi
            </a>
            <a
              href="https://github.com/ThaiThienThuan"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider flex items-center justify-center gap-2"
            >
              <Github className="h-5 w-5" />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
