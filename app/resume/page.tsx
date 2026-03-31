"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { ContentFrame } from "@/components/content-frame"
import { portfolioData } from "@/lib/portfolio-data"
import { Download } from "lucide-react"
import Link from "next/link"

export default function ResumePage() {
  const { t, language } = useI18n()

  return (
    <main className="pt-20">
      <section className="min-h-screen px-4 py-20 bg-background">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <ContentFrame variant="highlight" className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
                {t("resume.title")}
              </h1>
            </ContentFrame>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/ThaiThienThuanCV_EN.pdf"
                download
                className="flex-1 px-6 py-4 bg-primary text-background hover:bg-primary/80 transition-all font-bold uppercase text-base tracking-wider flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5" />
                {t("resume.downloadEn")}
              </a>
              <a
                href="/ThaiThienThuanCV_VN.pdf"
                download
                className="flex-1 px-6 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-base tracking-wider flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5" />
                {t("resume.downloadVi")}
              </a>
            </div>
          </motion.div>

          {/* Resume Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-16"
          >
            {/* Personal Info */}
            <ContentFrame variant="default" className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-2">{portfolioData.personal.name}</h2>
                <p className="text-lg text-primary font-mono mb-4">{portfolioData.personal.role}</p>
                <p className="text-base text-muted-foreground mb-4">
                  {language === "vi" ? portfolioData.personal.bio_vi : portfolioData.personal.bio_en}
                </p>
                <div className="flex flex-wrap justify-center gap-6 text-sm">
                  <a href={`mailto:${portfolioData.personal.email}`} className="hover:text-primary transition-colors">
                    {portfolioData.personal.email}
                  </a>
                  <span className="text-primary/30">•</span>
                  <a href={`tel:${portfolioData.personal.zalo}`} className="hover:text-primary transition-colors">
                    {portfolioData.personal.zalo}
                  </a>
                  <span className="text-primary/30">•</span>
                  <span>{portfolioData.personal.location}</span>
                </div>
              </div>
            </ContentFrame>

            {/* Skills */}
            <div>
              <ContentFrame variant="highlight" className="mb-6">
                <h3 className="text-3xl font-bold uppercase tracking-tight">{t("resume.skills")}</h3>
              </ContentFrame>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: t("resume.frontend"), value: portfolioData.skills.frontend.en },
                  { label: t("resume.backend"), value: portfolioData.skills.backend.en },
                  { label: t("resume.database"), value: portfolioData.skills.database.en },
                  { label: t("resume.tools"), value: portfolioData.skills.tools.en },
                  { label: t("resume.integrations"), value: portfolioData.skills.integrations.en },
                ].map((skill) => (
                  <ContentFrame key={skill.label} variant="default" className="p-6">
                    <p className="text-sm font-bold text-primary mb-3 uppercase tracking-widest">{skill.label}</p>
                    <p className="text-base text-foreground/90">{skill.value}</p>
                  </ContentFrame>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <ContentFrame variant="highlight" className="mb-6">
                <h3 className="text-3xl font-bold uppercase tracking-tight">{t("resume.education")}</h3>
              </ContentFrame>

              <ContentFrame variant="default" className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-bold mb-2">{portfolioData.education.school}</h4>
                    <p className="text-lg text-primary font-mono">{portfolioData.education.degree_en}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{portfolioData.education.period}</p>
                    <p className="text-2xl font-extrabold text-primary tracking-tight">GPA: {portfolioData.education.gpa}</p>
                  </div>
                </div>
                <p className="text-base text-foreground/90">
                  {language === "vi" ? "Chuyên ngành: " : "Major: "}
                  {portfolioData.education.focus_en}
                </p>
              </ContentFrame>
            </div>

            {/* Certificates */}
            <div>
              <ContentFrame variant="highlight" className="mb-6">
                <h3 className="text-3xl font-bold uppercase tracking-tight">{t("resume.certificates")}</h3>
              </ContentFrame>

              <div className="space-y-4">
                {portfolioData.certificates.map((cert) => (
                  <ContentFrame key={cert.id} variant="default" className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xl font-bold mb-2">{cert.name}</h4>
                        {cert.issuer && <p className="text-sm text-muted-foreground">{cert.issuer}</p>}
                        {cert.score && (
                          <p className="text-2xl font-extrabold text-primary tracking-tight">
                            {language === "vi" ? "Điểm: " : "Score: "}
                            {cert.score}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-sm text-primary">{cert.year || cert.date}</p>
                        {cert.validUntil && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {language === "vi" ? "Có hiệu lực đến: " : "Valid until: "}
                            {cert.validUntil}
                          </p>
                        )}
                      </div>
                    </div>
                  </ContentFrame>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div>
              <ContentFrame variant="highlight" className="mb-6">
                <h3 className="text-3xl font-bold uppercase tracking-tight">{t("resume.projects")}</h3>
              </ContentFrame>

              <div className="space-y-8">
                {portfolioData.projects.map((project) => (
                  <ContentFrame key={project.id} variant="default" className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="text-2xl font-bold mb-2">
                          {language === "vi" ? project.name_vi : project.name_en}
                        </h4>
                        <p className="text-lg text-primary font-mono mb-2">
                          {language === "vi" ? project.tagline_vi : project.tagline_en}
                        </p>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">{project.period}</div>
                    </div>

                    <p className="text-base text-foreground/90 mb-6 leading-relaxed">
                      {language === "vi" ? project.description_vi : project.description_en}
                    </p>

                    <div>
                      <p className="text-sm font-bold text-primary mb-4 uppercase tracking-widest">
                        {language === "vi" ? "Điểm Nổi Bật" : "Key Highlights"}
                      </p>
                      <ul className="space-y-2">
                        {(language === "vi" ? project.highlights_vi : project.highlights_en).map((highlight, i) => (
                          <li key={i} className="text-base text-foreground/90 flex gap-3">
                            <span className="text-primary flex-shrink-0">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Project Stats */}
                    <div className="mt-6 pt-6 border-t border-primary/10 grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div key={key}>
                          <p className="text-xs text-primary font-mono uppercase mb-1">
                            {key.replace(/_/g, " ")}
                          </p>
                          <p className="text-2xl font-bold">{value}</p>
                        </div>
                      ))}
                    </div>
                  </ContentFrame>
                ))}
              </div>
            </div>

            {/* Back to Projects Link */}
            <div className="text-center pt-8">
              <Link
                href="/projects"
                className="px-8 py-4 bg-primary text-background hover:bg-primary/80 transition-all font-bold uppercase tracking-wider inline-block"
              >
                {language === "vi" ? "Xem Dự Án Chi Tiết" : "View Detailed Projects"}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
