"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { Github, Mail, Phone, MapPin } from "lucide-react"
import { ContentFrame } from "@/components/content-frame"

export default function ContactPage() {
  const { t } = useI18n()

  return (
    <main className="pt-32 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight border-l-4 border-primary pl-4 mb-4 uppercase">
            {t("contact.title")}
          </h1>
          <p className="text-muted-foreground ml-6 mb-16">
            {t("contact.description")}
          </p>
        </motion.div>

        {/* Contact Info Only */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8"
        >
          <ContentFrame variant="default" className="space-y-6">
            {/* Email */}
            <div className="flex items-start gap-4">
              <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2 uppercase text-sm tracking-wider">
                  Email
                </h3>
                <a
                  href="mailto:thaithienthuan.wo@gmail.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  thaithienthuan.wo@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2 uppercase text-sm tracking-wider">
                  Điện thoại
                </h3>
                <a
                  href="tel:0349371989"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  0349 371 989
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2 uppercase text-sm tracking-wider">
                  Vị trí
                </h3>
                <p className="text-sm text-muted-foreground">
                  TP. Hồ Chí Minh, Việt Nam
                </p>
              </div>
            </div>
          </ContentFrame>

          {/* Social */}
          <ContentFrame variant="highlight">
            <h3 className="font-bold mb-6 uppercase text-sm tracking-wider">
              Mạng xã hội
            </h3>

            <div className="flex flex-col gap-4">
              <a
                href="https://github.com/ThaiThienThuan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border border-border hover:border-primary transition-all group"
              >
                <Github className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-mono">
                  github.com/ThaiThienThuan
                </span>
              </a>
            </div>
          </ContentFrame>

          {/* Status */}
          <ContentFrame variant="default">
            <h3 className="font-bold mb-4 uppercase text-sm tracking-wider text-primary">
              Trạng thái
            </h3>

            <div className="space-y-2 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sẵn sàng:</span>
                <span className="text-primary">CÓ</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Thời gian phản hồi:
                </span>
                <span className="text-foreground">~24h</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Múi giờ:</span>
                <span className="text-foreground">GMT+7</span>
              </div>
            </div>
          </ContentFrame>
        </motion.div>
      </div>
    </main>
  )
}