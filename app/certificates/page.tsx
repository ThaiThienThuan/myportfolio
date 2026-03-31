"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { ContentFrame } from "@/components/content-frame"
import { portfolioData } from "@/lib/portfolio-data"
import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function CertificatesPage() {
  const { t, language } = useI18n()
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null)
  const [imageLoadError, setImageLoadError] = useState<{ [key: string]: boolean }>({})

  const selectedCert = selectedCertIndex !== null ? portfolioData.certificates[selectedCertIndex] : null

  const handleNext = () => {
    if (selectedCertIndex !== null && selectedCertIndex < portfolioData.certificates.length - 1) {
      setSelectedCertIndex(selectedCertIndex + 1)
    }
  }

  const handlePrev = () => {
    if (selectedCertIndex !== null && selectedCertIndex > 0) {
      setSelectedCertIndex(selectedCertIndex - 1)
    }
  }
  const getPdfUrl = (imagePath: string) => {
    return imagePath.replace(/\.(png|jpg|jpeg|webp)$/i, ".pdf")
  }
  return (
    <main className="pt-20">
      <section className="min-h-screen px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <ContentFrame variant="highlight" className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
                {t("certs.title")}
              </h1>
            </ContentFrame>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              {language === "vi"
                ? "Các chứng chỉ và giải pháp được công nhận."
                : "Professional certifications and credentials."}
            </p>
          </motion.div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {portfolioData.certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ContentFrame
                  variant="default"
                  className="h-full flex flex-col cursor-pointer group overflow-hidden hover:border-primary/60 transition-colors"
                  onClick={() => setSelectedCertIndex(index)}
                >
                  {/* Certificate Preview */}
                  <div className="relative bg-gradient-to-br from-primary/10 to-primary/5 aspect-video mb-6 overflow-hidden rounded-sm border border-primary/20 flex items-center justify-center">
                    {imageLoadError[cert.id] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-primary/5">
                        <div className="text-4xl font-bold text-primary/30 mb-2">📜</div>
                        <p className="text-sm text-primary/50 text-center px-4">{cert.name}</p>
                      </div>
                    ) : (
                      <>
                        <Image
                          src={cert.image}
                          alt={cert.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={() => setImageLoadError({ ...imageLoadError, [cert.id]: true })}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      </>
                    )}
                  </div>

                  {/* Certificate Info */}
                  <div className="flex-1 flex flex-col gap-3">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold mb-2">{cert.name}</h3>
                      {cert.issuer && <p className="text-sm text-muted-foreground">{cert.issuer}</p>}
                    </div>

                    {/* TOEIC Specific Info */}
                    {cert.id === "toeic" && (
                      <div className="grid grid-cols-3 gap-3 py-4 border-y border-primary/10">
                        <div>
                          <p className="text-xs text-primary font-mono mb-1 uppercase">{t("certs.listeningScore")}</p>
                          <p className="text-2xl font-bold">{cert.listening}</p>
                        </div>
                        <div>
                          <p className="text-xs text-primary font-mono mb-1 uppercase">{t("certs.readingScore")}</p>
                          <p className="text-2xl font-bold">{cert.reading}</p>
                        </div>
                        <div>
                          <p className="text-xs text-primary font-mono mb-1 uppercase">{t("certs.totalScore")}</p>
                          <p className="text-2xl font-bold">{cert.total}</p>
                        </div>
                      </div>
                    )}

                    {/* Date */}
                    <div>
                      <p className="text-sm font-mono text-primary">{cert.year || cert.date}</p>
                      {cert.validUntil && (
                        <p className="text-xs text-muted-foreground">
                          {t("certs.validUntil")}: {cert.validUntil}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-auto">
                      {/* View button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedCertIndex(index)
                        }}
                        className="flex-1 px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary transition-colors text-sm font-mono"
                      >
                        {t("certs.viewFullsize")}
                      </button>

                      {/* Download PDF (NOT TOEIC) */}
                      {cert.id !== "toeic" && (
                        <a
                          href={getPdfUrl(cert.image)}
                          download
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center gap-2 text-xs px-3 py-2 border border-primary/20 hover:border-primary hover:bg-primary/5 transition-all"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                            <path d="M10 9H8" />
                            <path d="M16 13H8" />
                            <path d="M16 17H8" />
                          </svg>
                          {language === "vi" ? "Tải về" : "Download"}
                        </a>
                      )}
                    </div>
                  </div>
                </ContentFrame>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {selectedCert && selectedCertIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCertIndex(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full max-w-4xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-primary/20">
              <h2 className="text-xl md:text-2xl font-bold text-white">{selectedCert.name}</h2>
              <button
                onClick={() => setSelectedCertIndex(null)}
                className="p-2 hover:bg-white/10 rounded transition-colors text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Image Container */}
            <div className="flex-1 flex items-center justify-center relative bg-black/50 overflow-hidden">
              {imageLoadError[selectedCert.id] ? (
                <div className="flex flex-col items-center justify-center text-center gap-4">
                  <div className="text-8xl">📜</div>
                  <p className="text-white text-2xl font-bold">{selectedCert.name}</p>
                  {selectedCert.issuer && <p className="text-white/70 text-lg">{selectedCert.issuer}</p>}
                  {selectedCert.id === "toeic" && (
                    <div className="text-white mt-4 space-y-2">
                      <p className="text-3xl font-bold">{selectedCert.score}</p>
                      <p className="text-lg">
                        {language === "vi" ? "Nghe: " : "Listening: "}
                        {selectedCert.listening} / {language === "vi" ? "Đọc: " : "Reading: "}
                        {selectedCert.reading}
                      </p>
                      {selectedCert.validUntil && (
                        <p className="text-base text-white/70">
                          {t("certs.validUntil")}: {selectedCert.validUntil}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.name}
                    fill
                    className="object-contain"
                    onError={() => setImageLoadError({ ...imageLoadError, [selectedCert.id]: true })}
                  />
                </div>
              )}
            </div>

            {/* Navigation & Info */}
            <div className="bg-black/80 border-t border-primary/20 p-4 flex justify-between items-center">
              <div className="text-white">
                <p className="font-mono text-sm text-primary mb-1">{selectedCert.id}</p>
                <p className="text-sm">
                  {selectedCertIndex + 1} {language === "vi" ? "trong" : "of"} {portfolioData.certificates.length}
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handlePrev}
                  disabled={selectedCertIndex === 0}
                  className="p-3 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-colors text-white"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={selectedCertIndex === portfolioData.certificates.length - 1}
                  className="p-3 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-colors text-white"
                  aria-label="Next certificate"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <button
                onClick={() => setSelectedCertIndex(null)}
                className="px-4 py-2 bg-primary text-black hover:bg-primary/80 transition-all font-bold uppercase text-sm"
              >
                {t("common.close")}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </main>
  )
}
