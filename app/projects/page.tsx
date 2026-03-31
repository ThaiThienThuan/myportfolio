"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { ContentFrame } from "@/components/content-frame"
import { portfolioData } from "@/lib/portfolio-data"
import { useState } from "react"
import { X, Play, ExternalLink } from "lucide-react"
import Link from "next/link"
import { Github } from "lucide-react"
export default function ProjectsPage() {
  const { t, language } = useI18n()
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  const selectedProjectData = portfolioData.projects.find((p) => p.id === selectedProject)

  return (
    <main className="pt-20">
      <section className="min-h-screen px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <ContentFrame variant="highlight" className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
                {t("projects.title")}
              </h1>
            </ContentFrame>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              {language === "vi"
                ? "Các dự án thực tế được xây dựng với kỹ thuật và độc lập nghĩa."
                : "Real-world projects built with technical excellence and thoughtful design."}
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {portfolioData.projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <ContentFrame variant="default" className="h-full flex flex-col group cursor-pointer overflow-hidden">
                  {/* Project Image */}
                  <div className="relative bg-gradient-to-br from-primary/10 to-primary/5 aspect-video mb-6 overflow-hidden rounded-sm border border-primary/20">
                    <motion.div
                      className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors pointer-events-none"
                    />
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="mb-4">
                            {project.id === "3man-realestate" ? (
                              <img
                                src={project.image}
                                alt={language === "vi" ? project.name_vi : project.name_en}
                                className="w-120 h-120 mx-auto object-contain"
                              />
                            ) : (
                              <img
                                src={project.image}
                                alt={language === "vi" ? project.name_vi : project.name_en}
                                className="w-90 h-90 mx-auto object-contain"
                              />
                            )}
                          </div>
                        <p className="text-primary/50 font-mono text-sm">
                          {project.id === "3man-realestate" ? "Real Estate Platform" : "Reading App"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="flex-1 flex flex-col gap-4">
                    <div>
                      <p className="text-primary text-sm font-mono mb-2">{project.period}</p>
                      <h3 className="text-2xl md:text-3xl font-bold mb-3">
                        {language === "vi" ? project.name_vi : project.name_en}
                      </h3>
                      <p className="text-muted-foreground text-base mb-4">
                        {language === "vi" ? project.tagline_vi : project.tagline_en}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-primary/10">
                      {project.id === "3man-realestate" ? (
                        <>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">{t("achievements.components")}</p>
                            <p className="text-2xl font-bold">{project.stats.frontend_components}</p>
                          </div>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">{t("achievements.endpoints")}</p>
                            <p className="text-2xl font-bold">{project.stats.endpoints}</p>
                          </div>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">{t("achievements.backendModules")}</p>
                            <p className="text-2xl font-bold">{project.stats.backend_modules}</p>
                          </div>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">{t("achievements.poiTypes")}</p>
                            <p className="text-2xl font-bold">{project.stats.poi_types}</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">{t("achievements.screens")}</p>
                            <p className="text-2xl font-bold">{project.stats.screens}</p>
                          </div>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">{t("achievements.services")}</p>
                            <p className="text-2xl font-bold">{project.stats.services}</p>
                          </div>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">Dart Files</p>
                            <p className="text-2xl font-bold">{project.stats.dart_files}</p>
                          </div>
                          <div>
                            <p className="text-sm text-primary font-mono mb-1">Sample Data</p>
                            <p className="text-2xl font-bold">{project.stats.sample_data}</p>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <p className="text-sm font-bold text-primary mb-3 uppercase tracking-widest">
                        {t("projects.tech")}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span key={tech} className="px-3 py-1 bg-primary/10 text-primary text-xs font-mono border border-primary/30 rounded-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 mt-auto">
                      <button
                        onClick={() => setSelectedProject(project.id)}
                        className="flex-1 px-4 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-bold uppercase text-sm tracking-wider flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {t("projects.viewProject")}
                      </button>
                      {project.videoUrl && (
                        <button
                          onClick={() => setSelectedProject(project.id)}
                          className="px-4 py-3 bg-primary text-background hover:bg-primary/80 transition-all font-bold uppercase text-sm tracking-wider flex items-center gap-2"
                        >
                          <Play className="w-4 h-4" />
                          {t("projects.viewDemo")}
                        </button>
                      )}
                      {project.github && (
                        <Link
                          href={project.github}
                          target="_blank"
                          onClick={(e) => e.stopPropagation()}
                          className="px-4 py-3 border border-primary/30 hover:bg-primary/10 transition-all flex items-center justify-center"
                        >
                          <Github className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </ContentFrame>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && selectedProjectData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-background border border-primary/20 rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-primary/10 bg-background/95">
              <h2 className="text-2xl md:text-3xl font-bold">
                {language === "vi" ? selectedProjectData.name_vi : selectedProjectData.name_en}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-primary/10 rounded transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-8">
              {/* Video Section */}
              {selectedProjectData.videoUrl && (
                <div>
                  <h3 className="text-xl font-bold mb-4 uppercase tracking-widest text-primary">
                    {language === "vi" ? "Video Demo" : "Demo Video"}
                  </h3>
                  <div className="aspect-video bg-black rounded-sm overflow-hidden border border-primary/20">
                    <iframe
                      width="100%"
                      height="100%"
                      src={selectedProjectData.videoUrl}
                      title={language === "vi" ? selectedProjectData.name_vi : selectedProjectData.name_en}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-widest text-primary">
                  {language === "vi" ? "Mô Tả" : "Overview"}
                </h3>
                <p className="text-base leading-relaxed text-foreground/90">
                  {language === "vi" ? selectedProjectData.description_vi : selectedProjectData.description_en}
                </p>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-widest text-primary">
                  {language === "vi" ? "Điểm Nổi Bật" : "Key Highlights"}
                </h3>
                <ul className="space-y-3">
                  {(language === "vi" ? selectedProjectData.highlights_vi : selectedProjectData.highlights_en).map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-base leading-relaxed">
                      <span className="text-primary font-bold flex-shrink-0">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-widest text-primary">
                  {t("projects.tech")}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProjectData.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-primary/10 text-primary text-sm font-mono border border-primary/30 rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <div className="pt-4">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-full px-6 py-4 bg-primary text-background hover:bg-primary/80 transition-all font-bold uppercase tracking-wider"
                >
                  {t("common.close")}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </main>
  )
}
