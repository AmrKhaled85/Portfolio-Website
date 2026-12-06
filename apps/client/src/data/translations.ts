export type Language = "en" | "ar";

export const translations = {
  en: {
    nav: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    hero: {
      hello: "Hello, I’m",
      role: "React Front-End Developer",
      intro:
        "I build responsive, scalable, and user-friendly web applications—turning product ideas into thoughtful interfaces with clean code and reliable front-end architecture.",
      viewProjects: "View projects",
      downloadCv: "Download CV",
      focusTitle: "Front-end focus",
      focusSub: "Reusable systems · Responsive UX",
      scrollText: "Scroll to explore",
    },
    about: {
      index: "01",
      eyebrow: "About",
      title: "Building thoughtful web interfaces.",
      description:
        "A business-minded developer who cares equally about how a product works, how it feels, and how well it scales.",
      lead: "I’m a Frontend Developer specializing in React.js with a strong foundation in modern web development.",
      body1:
        "My work combines React, TypeScript, JavaScript, Tailwind CSS, and REST APIs to create interfaces that stay clear and dependable across devices.",
      body2:
        "As a DEPI and NTI graduate, I’ve gained hands-on experience delivering real-world projects and collaborating in team environments. I’m passionate about clean code, practical problem-solving, and continuous technical growth.",
      objectiveTitle: "Career objective",
      objectiveDesc:
        "Contribute to ambitious product teams where thoughtful frontend engineering creates measurable user value.",
      stats: [
        { value: "04", label: "Freelance Projects", detail: "Delivered & verified" },
        { value: "20+", label: "Technologies", detail: "Across modern web stacks" },
      ],
    },
    education: {
      index: "02",
      eyebrow: "Education",
      title: "Academic Background.",
      description:
        "Specialized academic training combining business administration and information systems.",
      institution: "Higher Institute for Commercial Sciences – El-Mahalla El-Kobra",
      degree: "Bachelor of Business Administration (BBA) – Business Information Systems (BIS)",
      period: "Oct 2022 – July 2026",
      gpa: "GPA: 3.15",
    },
    skills: {
      index: "03",
      eyebrow: "Skills",
      title: "Modern skills & technologies.",
      description:
        "From semantic interfaces to connected applications, every tool supports a clear role in the delivery process.",
      conceptLabel: "Also grounded in",
      conceptDesc:
        "Responsive Web Design · REST API Integration · Cross-Browser Testing · UI/UX Principles · Performance Optimization",
      groups: [
        { title: "Frontend", eyebrow: "Interface engineering" },
        { title: "Backend", eyebrow: "Connected products" },
        { title: "Tools", eyebrow: "Daily workflow" },
      ],
    },
    experience: {
      index: "04",
      eyebrow: "Experience",
      title: "Learning through real delivery.",
      description:
        "A timeline shaped by technical training, collaborative projects, business exposure, freelance delivery, and customer empathy.",
      viewCert: "View Certificate",
      viewReview: "View Review",
      viewProof: "View Proof",
      items: [
        {
          period: "Dec 2025 – Present",
          role: "Freelance",
          company: "Mostaql",
          location: "Remote",
          projects: [
            {
              title: "Achievement Report Presentation Design",
              details: [
                "Designed and delivered a professional PowerPoint report based on client requirements.",
                "Successfully completed the project on time with positive client feedback.",
              ],
            },
          ],
        },
        {
          period: "Dec 2025 – Present",
          role: "Freelance",
          company: "Freelance Yard",
          location: "Remote",
          projects: [
            {
              title: "Basic Button Styling",
              details: [
                "Designed and implemented interactive, reusable button components with custom hover and focus states.",
              ],
            },
            {
              title: "Basic Image Carousel Creation",
              details: [
                "Built a responsive image slider with smooth slide transitions and navigation controls.",
              ],
            },
            {
              title: "Basic Font Pairing",
              details: [
                "Curated typography scale guidelines and paired font families for optimal web readability.",
              ],
            },
          ],
        },
        {
          period: "Nov 2025 — Jul 2026",
          role: "React Front-End Developer — Trainee",
          company: "Digital Egypt Pioneers Initiative (DEPI)",
          location: "Remote",
          details: [
            "Built full-stack applications using React.js, Node.js, Express.js, and MySQL.",
            "Collaborated in Agile team projects and implemented REST APIs.",
          ],
        },
        {
          period: "Sep 2025 — Nov 2025",
          role: "Web Designer — Trainee",
          company: "National Telecommunication Institute (NTI)",
          location: "Assiut, Egypt",
          details: [
            "Built responsive websites using HTML, CSS, and JavaScript.",
            "Applied UI/UX best practices across multiple screen sizes.",
          ],
        },
        {
          period: "Jul 2025 — Aug 2025",
          role: "Summer Intern",
          company: "CIB Egypt",
          location: "Remote",
          details: [
            "Participated in financial case studies focused on sustainable finance and banking innovation.",
            "Collaborated with teams to analyze real business scenarios and present solutions.",
          ],
        },
        {
          period: "Feb 2024 — May 2024",
          role: "Customer Service Agent — Part-Time",
          company: "iSON Xperiences",
          location: "Assiut, Egypt",
          details: [
            "Handled 50+ customer inquiries daily via phone and email.",
            "Maintained high customer satisfaction while resolving complaints efficiently.",
          ],
        },
      ],
    },
    projects: {
      index: "05",
      eyebrow: "Selected work",
      title: "Featured Projects.",
      description:
        "Explore selected web applications featuring responsive UI design, clean code architecture, and interactive user experiences.",
      viewCase: "View case study",
      features: "Features",
      contribution: "My contribution",
      challenges: "Challenges",
      technologies: "Technologies",
      liveDemo: "Live demo",
      github: "GitHub",
    },
    contact: {
      index: "06",
      eyebrow: "Contact",
      title: "Let’s build something clear and useful.",
      description:
        "I’m open to frontend roles, collaborative product work, and freelance projects where design quality and implementation discipline both matter.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      locationVal: "Assiut, Egypt",
      github: "GitHub",
      linkedin: "LinkedIn",
      portfolio: "Portfolio",
      portfolioVal: "Live Applications",
    },
    footer: {
      role: "React Front-End Developer",
      rights: "Amr Khaled Sayed. Built with React & TypeScript.",
      backToTop: "Back to top",
    },
  },
  ar: {
    nav: [
      { label: "الرئيسية", href: "#home" },
      { label: "عني", href: "#about" },
      { label: "التعليم", href: "#education" },
      { label: "المهارات", href: "#skills" },
      { label: "الخبرات", href: "#experience" },
      { label: "المشاريع", href: "#projects" },
      { label: "التواصل", href: "#contact" },
    ],
    hero: {
      hello: "أهلاً، أنا",
      role: "مطور واجهات أمامية React",
      intro:
        "أقوم ببناء تطبيقات ويب متجاوبة وسريعة وسهلة الاستخدام—مع تحويل أفكار المنتجات إلى واجهات برمجية نظيفة وبنية أمامية قوية وموثوقة.",
      viewProjects: "استعراض المشاريع",
      downloadCv: "تحميل السيرة الذاتية",
      focusTitle: "التركيز الرئيسي",
      focusSub: "أنظمة قابلة لإعادة الاستخدام · تصميم متجاوب",
      scrollText: "التمرير للاستكشاف",
    },
    about: {
      index: "01",
      eyebrow: "عن المطور",
      title: "بناء واجهات ويب مدروسة بعناية.",
      description:
        "مطور مهتم بجودة المنتج، يحرص على كفاءة الأداء وسلاسة تجربة المستخدم وقابلية التوسع.",
      lead: "أنا مطور واجهات أمامية متخصص في React.js مع أساس قوي في أحدث تقنيات الويب الحديثة.",
      body1:
        "أدمج في عملي بين React و TypeScript و JavaScript و Tailwind CSS و REST APIs لخلق واجهات واضحة وموثوقة على جميع الأجهزة الشاشات.",
      body2:
        "خريج مبادرتي DEPI و NTI، واكتسبت خبرة عملية في تسليم مشاريع واقعية والعمل ضمن فرق برمجية. شغوف بالكود النظيف وحل المشكلات والتعلم المستمر.",
      objectiveTitle: "الهدف المهني",
      objectiveDesc:
        "المساهمة في بناء منتجات مميزة من خلال تطوير واجهات موثوقة تقدم قيمة حقيقية للمستخدمين.",
      stats: [
        { value: "04", label: "مشاريع عمل حر", detail: "مكتملة وموثقة" },
        { value: "20+", label: "تقنيات وأدوات", detail: "في مختلف تقنيات الويب" },
      ],
    },
    education: {
      index: "02",
      eyebrow: "التعليم",
      title: "المسار الأكاديمي.",
      description:
        "دراسة أكاديمية متخصصة تجمع بين إدارة الأعمال ونظم المعلومات الإدارية.",
      institution: "المعهد العالي للعلوم التجارية — المحلة الكبرى",
      degree: "بكالوريوس إدارة الأعمال — نظم المعلومات الإدارية (BIS)",
      period: "أكتوبر 2022 — يوليو 2026",
      gpa: "المعدل التراكمي: 3.15",
    },
    skills: {
      index: "03",
      eyebrow: "المهارات",
      title: "المهارات والتقنيات الحديثة.",
      description:
        "أدوات وتقنيات نعتمد عليها لبناء واجهات برمجية متكاملة وسريعة.",
      conceptLabel: "أساسيات أخرى",
      conceptDesc:
        "التصميم المتجاوب · ربط REST APIs · اختبار التوافق · مبادئ UI/UX · تحسين الأداء",
      groups: [
        { title: "الواجهات الأمامية", eyebrow: "بناء وتصميم الواجهات" },
        { title: "الخدمات الخلفية", eyebrow: "ربط البيانات وتكامل النظام" },
        { title: "أدوات العمل", eyebrow: "بيئة العمل اليومية" },
      ],
    },
    experience: {
      index: "04",
      eyebrow: "الخبرات",
      title: "مسيرة ممتدة بالخبرة والتطوير.",
      description:
        "محطات رئيسية بين التدريب التقني، تنفيذ المشاريع البرمجية، والعمل الحر.",
      viewCert: "عرض الشهادة",
      viewReview: "عرض التقييم",
      viewProof: "عرض الإثبات",
      items: [
        {
          period: "Dec 2025 – Present",
          role: "عمل حر",
          company: "مستقل (Mostaql)",
          location: "عن بُعد",
          projects: [
            {
              title: "تصميم تقرير الإنجازات والأنشطة",
              details: [
                "تصميم وتسليم تقرير عرض تقديمي احترافي بلغة العميل وبشكل منظم ومتقن.",
                "إتمام المشروع في الوقت المحدد والحصول على تقييم ممتاز 5 نجوم.",
              ],
            },
          ],
        },
        {
          period: "Dec 2025 – Present",
          role: "عمل حر",
          company: "Freelance Yard",
          location: "عن بُعد",
          projects: [
            {
              title: "تنسيق وتصميم الأزرار Basic Button Styling",
              details: [
                "تصميم وتنفيذ أزرار تفاعلية قابلة لإعادة الاستخدام مع حالات التمرير والتركيز.",
              ],
            },
            {
              title: "إنشاء معرض صور تفاعلي Carousel",
              details: [
                "بناء معرض صور متجاوب وسلس مع عناصر تحكم وانتقالات مريحة للمستخدم.",
              ],
            },
            {
              title: "تناسق واختيار الخطوط Font Pairing",
              details: [
                "اختيار وتنسيق أحجام وأنواع الخطوط لضمان سهولة القراءة وتناسق الواجهة.",
              ],
            },
          ],
        },
        {
          period: "نوفمبر 2025 — يوليو 2026",
          role: "مطور واجهات أمامية React — متدرب",
          company: "مبادرة رواد مصر الرقمية (DEPI)",
          location: "عن بُعد",
          details: [
            "بناء تطبيقات ويب باستخدام React.js و Node.js و Express.js و MySQL.",
            "العمل ضمن فريق وفق منهجية Agile وتطوير وتكامل REST APIs.",
          ],
        },
        {
          period: "سبتمبر 2025 — نوفمبر 2025",
          role: "مصمم ويب — متدرب",
          company: "المعهد القومي للاتصالات (NTI)",
          location: "أسيوط، مصر",
          details: [
            "بناء مواقع متجاوبة باستعمال HTML و CSS و JavaScript.",
            "تطبيق أفضل معايير تجربة واجهة المستخدم على مختلف الشاشات.",
          ],
        },
        {
          period: "يوليو 2025 — أغسطس 2025",
          role: "تدريب صيفي",
          company: "البنك التجاري الدولي (CIB Egypt)",
          location: "عن بُعد",
          details: [
            "المشاركة في دراسات حالة مالية بالتركيز على الابتكار المصرفي والتمويل المستدام.",
            "التعاون مع الفرق لتحليل سيناريوهات الأعمال وتقديم الحلول المناسبة.",
          ],
        },
        {
          period: "فبراير 2024 — مايو 2024",
          role: "ممثل خدمة عملاء — دوام جزئي",
          company: "iSON Xperiences",
          location: "أسيوط، مصر",
          details: [
            "التعامل مع أكثر من 50 استفساراً يومياً عبر الهاتف والبريد الإلكتروني.",
            "الحفاظ على رضا العملاء وحل المشكلات بكفاءة عالية.",
          ],
        },
      ],
    },
    projects: {
      index: "05",
      eyebrow: "المشاريع المختارة",
      title: "المشاريع المميزة.",
      description:
        "استعرض مجموعة من تطبيقات الويب المصممة بأعلى معايير الجودة والأداء المتجاوب.",
      viewCase: "عرض التفاصيل",
      features: "المميزات",
      contribution: "دوري في المشروع",
      challenges: "التحديات",
      technologies: "التقنيات",
      liveDemo: "معاينة مباشرة",
      github: "كود المشروع",
    },
    contact: {
      index: "06",
      eyebrow: "التواصل",
      title: "لنقم ببناء شيء مميز ومفيد.",
      description:
        "أنا متاح لفرص العمل كمطور واجهات أمامية والمشاريع البرمجية والعمل الحر.",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      location: "الموقع",
      locationVal: "أسيوط، مصر",
      github: "جيت هاب",
      linkedin: "لينكد إن",
      portfolio: "المشاريع الحية",
      portfolioVal: "تطبيقات الويب",
    },
    footer: {
      role: "مطور واجهات أمامية React",
      rights: "عمرو خالد سيد. تم البناء باستخدام React و TypeScript.",
      backToTop: "العودة للأعلى",
    },
  },
};
