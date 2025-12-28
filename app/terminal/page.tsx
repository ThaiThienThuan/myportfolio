"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { Github, Award, Code2, Database, Lock, FileText } from "lucide-react"
import { ContentFrame } from "@/components/content-frame"

export default function TerminalPage() {
  const { t } = useI18n()

  const projects = [
    {
      title: "DACS - Nền tảng Rao tin Bất động sản",
      titleEn: "Real Estate Listing Platform",
      category: t("terminal.category.web"),
      desc: "Đồ án tâm đắc nhất - Web rao tin bất động sản với đầy đủ tính năng quản lý bất động sản",
      descEn: "Flagship project - Complete real estate listing platform with full management features",
      github: "https://github.com/ThaiThienThuan/DACS-BDSTC",
      tech: ["React", "Node.js", "Express", "MySQL"],
    },
    {
      title: "Lory - Ứng dụng Đọc Truyện",
      titleEn: "Story Reading Mobile App",
      category: t("terminal.category.web"),
      desc: "Ứng dụng di động đọc truyện với đồng bộ dữ liệu thực thời gian",
      descEn: "Mobile app for reading stories with real-time data synchronization",
      github: "https://github.com/ThaiThienThuan/Lory",
      tech: ["Flutter", "Firebase", "Dart"],
    },
    {
      title: "DALTWEB - Nền tảng Web Đầu tiên",
      titleEn: "First Web Platform",
      category: t("terminal.category.web"),
      desc: "Dự án web đầu tiên sử dụng C# và các công nghệ backend",
      descEn: "First web project using C# and backend technologies",
      github: "https://github.com/ThaiThienThuan/DALTWEB",
      tech: ["C#", "ASP.NET", "SQL Server"],
    },
    {
      title: "Bảo mật Thông tin - HUTECH",
      titleEn: "Information Security Course",
      category: t("terminal.category.security"),
      desc: "Các bài tập và đồ án về bảo mật thông tin, mã hóa, và cryptography",
      descEn: "Assignments and projects on information security, encryption, and cryptography",
      github: "https://github.com/ThaiThienThuan/bmttnc-hutech-2280603159-ThaiThienThuan",
      tech: ["Python", "Cryptography", "Security"],
    },
    {
      title: "MyPortfolio - Trang cá nhân này",
      titleEn: "Personal Portfolio Website",
      category: t("terminal.category.web"),
      desc: "Trang cá nhân, blog chia sẻ kiến thức, và giới thiệu dự án",
      descEn: "Personal portfolio site, knowledge sharing blog, and project showcase",
      github: "https://github.com/ThaiThienThuan/myportfolio",
      tech: ["Next.js", "React", "TypeScript", "Tailwind"],
    },
  ]

  const skills = [
    { name: "JavaScript/TypeScript", level: 85, nameVi: "JavaScript/TypeScript" },
    { name: "React & Next.js", level: 80, nameVi: "React & Next.js" },
    { name: "Node.js & Express", level: 80, nameVi: "Node.js & Express" },
    { name: "MySQL & Database", level: 75, nameVi: "MySQL & Database" },
    { name: "Responsive Design", level: 82, nameVi: "Thiết kế Responsive" },
    { name: "Git & Version Control", level: 78, nameVi: "Git & Quản lý Phiên bản" },
    { name: "Python", level: 70, nameVi: "Python" },
    { name: "Problem Solving", level: 85, nameVi: "Giải quyết vấn đề" },
  ]

  const credentials = [
    {
      title: "JavaScript Essential 1",
      titleVi: "JavaScript Essential 1",
      issuer: "Cisco Networking Academy",
      issuerVi: "Cisco Networking Academy",
      year: "2024",
      icon: Award,
      file: "javascript-essential-1.pdf",
      image: "/certificates/javascript-essential-1.png",
    },
    {
      title: "JavaScript Essential 2",
      titleVi: "JavaScript Essential 2",
      issuer: "Cisco Networking Academy",
      issuerVi: "Cisco Networking Academy",
      year: "2024",
      icon: Award,
      file: "javascript-essential-2.pdf",
      image: "/certificates/javascript-essential-2.png",
    },
    {
      title: "Networking Basics",
      titleVi: "Networking Basics",
      issuer: "Cisco Networking Academy",
      issuerVi: "Cisco Networking Academy",
      year: "2024",
      icon: Lock,
      file: "networking-basics.pdf",
      image: "/certificates/networking-basics.png",
    },
  ]

  return (
    <main className="pt-32 pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight border-l-4 border-primary pl-4 mb-4 uppercase">
            {t("terminal.title")}
          </h1>
          <p className="text-muted-foreground ml-6 mb-16">{t("terminal.subtitle")}</p>
        </motion.div>

        {/* Projects Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <ContentFrame variant="highlight" className="mb-8">
            <h2 className="text-2xl font-bold uppercase tracking-wider text-primary flex items-center gap-3">
              <Code2 className="h-6 w-6" />
              {t("terminal.projects")}
            </h2>
          </ContentFrame>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              >
                <ContentFrame variant="default" className="group relative hover:border-primary/60 h-full">
                  <div className="absolute top-0 right-0 p-2 text-[10px] text-primary font-mono opacity-50 uppercase">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold mb-1 mt-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-1 bg-primary/10 border border-primary/20 text-primary uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 border border-border hover:border-primary transition-all hover:-translate-y-1"
                      title="View on GitHub"
                    >
                      <Github className="h-5 w-5 text-primary" />
                    </a>
                  </div>
                </ContentFrame>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-20"
        >
          <ContentFrame variant="highlight">
            <h2 className="text-2xl font-bold mb-8 uppercase tracking-wider text-primary flex items-center gap-3">
              <Database className="h-6 w-6" />
              {t("terminal.skills")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + i * 0.05 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-mono">{skill.nameVi}</span>
                    <span className="text-xs text-primary font-mono">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.8 + i * 0.05 }}
                      className="h-full bg-primary"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </ContentFrame>
        </motion.section>

        {/* Credentials Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <ContentFrame variant="highlight" className="mb-8">
            <h2 className="text-2xl font-bold uppercase tracking-wider text-primary flex items-center gap-3">
              <Award className="h-6 w-6" />
              {t("terminal.credentials")}
            </h2>
          </ContentFrame>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {credentials.map((cred, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1.1 + i * 0.1 }}
              >
                <ContentFrame variant="default" className="group hover:border-primary/60 h-full flex flex-col">
                  <div className="relative w-full h-32 mb-4 overflow-hidden border border-border/50 group-hover:border-primary/30 transition-colors">
                    <img
                      src={cred.image || "/placeholder.svg"}
                      alt={cred.titleVi}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <cred.icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold mb-2 text-sm flex-grow">{cred.titleVi}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{cred.issuerVi}</p>
                  <p className="text-[10px] text-primary font-mono uppercase mb-4">{cred.year}</p>
                  <a
                    href={`/certificates/${cred.file}`}
                    download
                    className="inline-flex items-center gap-2 text-xs px-3 py-2 border border-primary/20 hover:border-primary hover:bg-primary/5 transition-all mt-auto"
                  >
                    <FileText className="h-4 w-4" />
                    Tải về
                  </a>
                </ContentFrame>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  )
}
