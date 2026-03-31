"use client"

import * as React from "react"

type Language = "vi" | "en"

interface Translation {
  [key: string]: {
    vi: string
    en: string
  }
}

const translations: Translation = {
  // Navbar
  "nav.home": { vi: "Trang chủ", en: "Home" },
  "nav.about": { vi: "Giới thiệu", en: "About" },
  "nav.terminal": { vi: "Terminal", en: "Terminal" },
  "nav.blog": { vi: "Blog", en: "Blog" },
  "nav.contact": { vi: "Liên hệ", en: "Contact" },

  // Home
  "home.title": { vi: "THÁI THIÊN THUẬN", en: "THÁI THIÊN THUẬN" },
  "home.tagline": { vi: "Steady steps, toward Stability", en: "Steady steps, toward Stability" },
  "home.slogan": { vi: "Sinh viên Web Developer | HUTECH", en: "Web Developer Student | HUTECH" },
  "home.status": { vi: "Trạng thái: Tìm cơ hội", en: "Status: Open to Opportunities" },
  "home.description": {
    vi: "Sinh viên năm 4 đại học HUTECH. Đam mê xây dựng web fullstack với kiến thức React, Node.js, Express và MySQL. Luôn học hỏi, thích sự thoải mái nhưng kiên định và bền bỉ.",
    en: "4th year student at HUTECH University. Passionate about building fullstack web applications with knowledge of React, Node.js, Express, and MySQL. Always learning, valuing simplicity with persistent dedication.",
  },

  // About
  "about.title": { vi: "System.Hồ_Sơ", en: "System.Profile" },
  "about.subtitle": { vi: "Tôi là ai", en: "Who I Am" },
  "about.description": {
    vi: "Tôi là Thái Thiên Thuận, sinh viên năm 4 đại học HUTECH, hiện đang hướng tới công việc Web Developer fullstack. Qua quá trình học tập, tôi đã tham gia phát triển nhiều dự án thực tế, giúp tôi có cái nhìn toàn diện từ frontend, backend đến database. Tôi là người thích sự thoải mái, kiên định và bền bỉ trong công việc. Mặc dù thế giới của tôi dường như chậm lại, và mọi thứ luôn đến trễ hơn người khác, nhưng tôi vẫn luôn hướng đến sự hoàn thiện mà không ngừng bước. Tôi không có tham vọng lớn, nhưng tôi đặt 100% trách nhiệm với mọi dự án mà tôi tham gia.",
    en: "I'm Thai Thien Thuan, a 4th year student at HUTECH University, pursuing a career as a fullstack Web Developer. Through my studies, I've developed multiple real-world projects, giving me comprehensive perspective from frontend, backend, to database. I'm someone who values simplicity, persistence, and dedication in my work. Although my world seems to move slowly and everything arrives later than others, I continually strive for excellence without stopping. I have no great ambitions, but I take 100% responsibility for every project I undertake.",
  },
  "about.philosophy": { vi: "Triết lý Lập trình", en: "Programming Philosophy" },
  "about.philosophy.text": {
    vi: "Steady steps, toward Stability. Tôi tin rằng mỗi bước trong hành trình lập trình của mình phải vững chắc và có mục đích. Không phải về tốc độ, mà về sự bền bỉ và trách nhiệm với những gì mình làm.",
    en: "Steady steps, toward Stability. I believe that each step in my programming journey must be solid and purposeful. It's not about speed, but about persistence and responsibility for what I do.",
  },
  "about.yearsXp": { vi: "Dự Án", en: "Projects" },
  "about.nodesLinked": { vi: "Chứng Chỉ", en: "Certificates" },

  // Terminal
  "terminal.title": { vi: "Archive.Terminal", en: "Archive.Terminal" },
  "terminal.subtitle": { vi: "Dự án & Chứng chỉ", en: "Projects & Credentials" },
  "terminal.projects": { vi: "Dự Án", en: "Projects" },
  "terminal.skills": { vi: "Kỹ Năng", en: "Skills" },
  "terminal.credentials": { vi: "Chứng Chỉ", en: "Credentials" },
  "terminal.category.network": { vi: "Mạng", en: "Network" },
  "terminal.category.web": { vi: "Web", en: "Web" },
  "terminal.category.security": { vi: "Bảo mật", en: "Security" },
  "terminal.category.systems": { vi: "Hệ thống", en: "Systems" },

  // Blog
  "blog.title": { vi: "Knowledge.Base", en: "Knowledge.Base" },
  "blog.subtitle": { vi: "Chia sẻ kiến thức về JavaScript", en: "Sharing JavaScript Knowledge" },
  "blog.readMore": { vi: "Đọc thêm", en: "Read More" },
  "blog.minuteRead": { vi: "phút đọc", en: "min read" },
  "blog.tag.javascript": { vi: "JavaScript", en: "JavaScript" },
  "blog.tag.async": { vi: "Bất đồng bộ", en: "Asynchronous" },
  "blog.tag.patterns": { vi: "Mẫu thiết kế", en: "Design Patterns" },
  "blog.tag.loops": { vi: "Vòng lặp", en: "Loops" },
  "blog.back": { vi: "Quay lại", en: "Back to Knowledge Base" },
  "blog.author": { vi: "Tác giả", en: "Author" },
  "blog.published": { vi: "Đã đăng", en: "Published" },

  // Contact
  "contact.title": { vi: "Thiết_Lập_Kết_Nối", en: "Establish_Connection" },
  "contact.description": {
    vi: "Hãy liên hệ với tôi qua email, điện thoại hoặc mạng xã hội. Tôi sẵn sàng lắng nghe và hợp tác.",
    en: "Feel free to reach out via email, phone, or social media. I'm ready to listen and collaborate.",
  },
  "contact.form.name": { vi: "Tên", en: "Name" },
  "contact.form.email": { vi: "Email", en: "Email" },
  "contact.form.message": { vi: "Tin nhắn", en: "Message" },
  "contact.form.send": { vi: "Gửi tin nhắn", en: "Send Message" },
  "contact.email": { vi: "Email", en: "Email" },
  "contact.location": { vi: "Vị trí", en: "Location" },
  "contact.location.value": { vi: "TP. Hồ Chí Minh, Việt Nam", en: "Ho Chi Minh City, Vietnam" },

  // Skills
  "skills.title": { vi: "Năng_Lực_Cốt_Lõi", en: "Core_Competencies" },

  // Projects
  "projects.title": { vi: "Archive.Dự_Án", en: "Archive.Projects" },

  // Footer
  "footer.stable": { vi: "[HỆ_THỊN_ỔN_ĐỊNH]", en: "[SYSTEM_STABLE]" },
  "footer.deployment": { vi: "TRIỂN_KHAI_HOẠT_ĐỘNG // NODE_VN_HCM", en: "DEPLOYMENT_ACTIVE // NODE_VN_HCM" },

  // Projects Page
  "projects.viewProject": { vi: "Xem Chi Tiết", en: "View Details" },
  "projects.viewDemo": { vi: "Xem Demo", en: "Watch Demo" },
  "projects.tech": { vi: "Công Nghệ", en: "Technologies" },
  "projects.period": { vi: "Thời Gian", en: "Period" },

  // Resume Page
  "resume.title": { vi: "CV / Hồ Sơ", en: "Resume / CV" },
  "resume.downloadEn": { vi: "Tải CV (Tiếng Anh)", en: "Download CV (English)" },
  "resume.downloadVi": { vi: "Tải CV (Tiếng Việt)", en: "Download CV (Vietnamese)" },
  "resume.skills": { vi: "Kỹ Năng", en: "Skills" },
  "resume.education": { vi: "Học Vấn", en: "Education" },
  "resume.certificates": { vi: "Chứng Chỉ", en: "Certificates" },
  "resume.projects": { vi: "Dự Án", en: "Projects" },
  "resume.frontend": { vi: "Frontend", en: "Frontend" },
  "resume.backend": { vi: "Backend", en: "Backend" },
  "resume.database": { vi: "Cơ Sở Dữ Liệu", en: "Database" },
  "resume.tools": { vi: "Công Cụ", en: "Tools" },
  "resume.integrations": { vi: "Tích Hợp", en: "Integrations" },

  // Certificates
  "certs.title": { vi: "Chứng Chỉ", en: "Certificates" },
  "certs.viewFullsize": { vi: "Xem Toàn Bộ", en: "View Fullscreen" },
  "certs.listeningReading": { vi: "Nghe & Đọc", en: "Listening & Reading" },
  "certs.validUntil": { vi: "Có hiệu lực đến", en: "Valid until" },
  "certs.listeningScore": { vi: "Điểm Nghe", en: "Listening Score" },
  "certs.readingScore": { vi: "Điểm Đọc", en: "Reading Score" },
  "certs.totalScore": { vi: "Tổng Điểm", en: "Total Score" },

  // Blog
  "blog.allPosts": { vi: "Tất cả bài viết", en: "All Posts" },
  "blog.javascript": { vi: "JavaScript & Dự Án", en: "JavaScript & Projects" },
  "blog.experience": { vi: "Chia Sẻ Kinh Nghiệm", en: "Sharing Experience" },
  "blog.search": { vi: "Tìm kiếm bài viết...", en: "Search posts..." },
  "blog.noPosts": { vi: "Không tìm thấy bài viết", en: "No posts found" },
  "blog.noResults": { vi: "Không có kết quả tìm kiếm", en: "No search results" },

  // Achievements
  "achievements.components": { vi: "Component Frontend", en: "Frontend Components" },
  "achievements.backendModules": { vi: "Module Backend", en: "Backend Modules" },
  "achievements.endpoints": { vi: "API Endpoint", en: "API Endpoints" },
  "achievements.poiTypes": { vi: "Loại POI", en: "POI Types" },
  "achievements.screens": { vi: "Màn Hình", en: "Screens" },
  "achievements.services": { vi: "Service", en: "Services" },

  // Social
  "social.github": { vi: "GitHub", en: "GitHub" },
  "social.linkedin": { vi: "LinkedIn", en: "LinkedIn" },
  "social.email": { vi: "Email", en: "Email" },
  "social.zalo": { vi: "Zalo", en: "Zalo" },
  "social.phone": { vi: "Điện Thoại", en: "Phone" },

  // Common
  "common.loading": { vi: "Đang tải...", en: "Loading..." },
  "common.close": { vi: "Đóng", en: "Close" },
  "common.back": { vi: "Quay lại", en: "Back" },
  "common.viewMore": { vi: "Xem thêm", en: "View more" },
}

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const I18nContext = React.createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = React.useState<Language>("en")

  const t = React.useCallback(
    (key: string) => {
      return translations[key]?.[language] || key
    },
    [language],
  )

  return <I18nContext.Provider value={{ language, setLanguage, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = React.useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
