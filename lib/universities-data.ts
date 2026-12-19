export interface HighlightItem {
  title: string;
  desc: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface UniversityTheme {
  primary: string;
  secondary: string;
  darkBg: string;
}

export interface CourseOffer {
  title: string;
  duration: string;
  desc: string;
  img: string;
  pdf: string;
}

export interface ApprovalItem {
  title: string;
  desc: string;
  image: string;
}

export interface WhyChooseCard {
  title: string;
  desc: string;
  image: string;
  variant: "dark" | "light";
}

export interface ApplyStep {
  number: number;
  title: string;
  desc: string;
  colorClass: string;
}

export interface UniversityData {
  id: string;
  name: string;
  logo: string;
  image: string;
  badge: string;
  bannerTitle: string;
  bannerSubtitle: string;
  coursesBullets: string[];
  coursesOptions: {
    value: string;
    label: string;
    disabled?: boolean;
    hidden?: boolean;
  }[];
  metaTitle: string;
  metaDesc: string;
  theme: UniversityTheme;
  highlights: HighlightItem[];
  stats?: StatItem[];
  faq?: FaqItem[];
  layoutOrder: string[];
  heroVariant: "standard" | "split-form" | "centered";
  highlightsVariant: "grid" | "timeline";

  formName: string;
  crmSource: string;
  utmSourceFallback: string;
  utmMediumFallback: string;

  aboutTitle?: string;
  aboutDesc?: string;
  aboutImage?: string;
  certificateTitle?: string;
  certificateDesc?: string;
  certificateImage?: string;
  coursesList?: CourseOffer[];
  approvalsList?: ApprovalItem[];
  whyChooseTitle?: string;
  whyChooseSubtitle?: string;
  whyChooseItems?: WhyChooseCard[];
  applyStepsList?: ApplyStep[];
  heroBgDesktop?: string;
  heroBgMobile?: string;
  specialisations?: { title: string; desc: string; image: string }[];
  outcomesList?: { title: string; desc: string; image?: string }[];
  heroTitleHtml?: string;
  bannerPartner?: string;
  heroBullets?: string[];
}

export interface EnrichedUniversityData extends UniversityData {
  aboutTitle: string;
  aboutDesc: string;
  aboutImage: string;
  certificateTitle: string;
  certificateDesc: string;
  certificateImage: string;
  coursesList: CourseOffer[];
  approvalsList: ApprovalItem[];
  whyChooseTitle: string;
  whyChooseSubtitle: string;
  whyChooseItems: WhyChooseCard[];
  applyStepsList: ApplyStep[];
  heroBgDesktop: string;
  heroBgMobile: string;
}

interface DynamicUniversityEntry {
  name: string;
  logo: string;
  image: string;
  badge: string;
  bannerTitle: string;
  bannerSubtitle: string;
  coursesBullets: string[];
  coursesOptions: string[];
  metaTitle: string;
  metaDesc: string;
  primaryColor: string;
  crmSource: string;
  aboutImage: string;
  certificateImage: string;
  heroBgDesktop: string;
  heroBgMobile: string;
  coursesList: CourseOffer[];
  approvalsList: ApprovalItem[];
}

const dynamicUniversities: Record<string, DynamicUniversityEntry> = {
  amity: {
    name: "Amity University Online",
    logo: "/amity/assets/img/Amity-online-logo.png",
    image: "/amity/assets/img/amity-model.webp",
    badge: "UGC Entitled Online Programs",
    bannerTitle: "Shape Your Future with Amity University Online",
    bannerSubtitle:
      "Pursue globally recognized Online MBA, MCA, BCA, and BBA degree programs from India's top private online university.",
    coursesBullets: [
      "Online MBA",
      "Online MCA",
      "Online BCA",
      "Online BBA",
      "Online M.Com",
      "Online B.Com",
    ],
    coursesOptions: [
      "Online MBA",
      "Online MCA",
      "Online BCA",
      "Online BBA",
      "Online M.Com",
      "Online B.Com",
    ],
    metaTitle:
      "Amity University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Explore UGC-entitled Online MBA, MCA, BCA, and BBA degree courses from Amity University Online. Apply now for flexible online learning with SODE.",
    primaryColor: "#002147",
    crmSource: "Amity Online LP",
    aboutImage: "/amity/assets/img/Amity-About.png",
    certificateImage: "/assets/images/sample-certificate.webp",
    heroBgDesktop: "/amity/assets/img/amity_new_desktop_bg.png",
    heroBgMobile: "/amity/assets/img/amity_new_mobile_bg.webp",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Build strategic business leadership and functional expertise with Amity University Online's UGC-entitled MBA program.",
        img: "/amity/assets/img/MBA-amity.png",
        pdf: "/amity/assets/brochures/amity_mba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Advance your software engineering, cloud, and AI skills through a structured Online MCA curriculum.",
        img: "/amity/assets/img/MCA-amity.png",
        pdf: "/amity/assets/brochures/amity_mca.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Develop programming, database, and modern web development capabilities with flexible online classes.",
        img: "/amity/assets/img/BCA-amity.png",
        pdf: "/amity/assets/brochures/amity_bca.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Master core management, finance, and marketing fundamentals tailored for aspiring business leaders.",
        img: "/amity/assets/img/BBA-amity.png",
        pdf: "/amity/assets/brochures/amity_bba.pdf",
      },
      {
        title: "Online M.Com",
        duration: "24 Months",
        desc: "Specialize in accounting, taxation, and corporate finance with industry-aligned postgraduate commerce modules.",
        img: "/amity/assets/img/MCOM-amity.png",
        pdf: "/amity/assets/brochures/amity_mcom.pdf",
      },
      {
        title: "Online B.Com",
        duration: "36 Months",
        desc: "Gain a strong foundation in commerce, financial accounting, and business analytics completely online.",
        img: "/amity/assets/img/BCOM-amity.png",
        pdf: "/amity/assets/brochures/amity_bcom.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "Recognized by the University Grants Commission for valid online degree programs.",
        image: "/amity/assets/img/Ugc-approval.png",
      },
      {
        title: "NAAC A+",
        desc: "Accredited with NAAC A+ grade reflecting high academic and institutional quality.",
        image: "/amity/assets/img/NaacA+-approval.png",
      },
      {
        title: "AICTE Approved",
        desc: "Aligned with AICTE quality benchmarks for management and technical education.",
        image: "/amity/assets/img/AICTE-Approval.png",
      },
      {
        title: "WES Recognized",
        desc: "Globally valued credentials recognized for international education and career mobility.",
        image: "/amity/assets/img/WES-Approval.png",
      },
    ],
  },
  cu: {
    name: "Chandigarh University Online",
    logo: "/cu/assets/img/cu-online.png",
    image: "/cu/assets/img/cu_new_mobile_img.png",
    badge: "NAAC A+ Accredited Programs",
    bannerTitle: "Accelerate Your Career with Chandigarh University Online",
    bannerSubtitle:
      "Earn your Online MBA, MCA, BCA, or BBA degree from Chandigarh University, one of India's fastest-growing universities.",
    coursesBullets: ["Online MBA", "Online MCA", "Online BCA", "Online BBA"],
    coursesOptions: ["Online MBA", "Online MCA", "Online BCA", "Online BBA"],
    metaTitle:
      "Chandigarh University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Discover Online MBA, MCA, BCA, and BBA programs from Chandigarh University Online. Get eligibility, fee structures, and placement opportunities.",
    primaryColor: "#d32f2f",
    crmSource: "CU Online LP",
    aboutImage: "/cu/assets/img/CU-about-image1.png",
    certificateImage: "/cu/assets/img/CU-sample-degree.png",
    heroBgDesktop: "/cu/assets/img/cu_new_desktop_bg.png",
    heroBgMobile: "/cu/assets/img/cu_new_mobile_bg.png.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Accelerate your management career with Chandigarh University Online's industry-focused MBA program.",
        img: "/cu/assets/img/mba-cu.png",
        pdf: "/cu/assets/brochures/MBA.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Build deep expertise in software systems, cloud computing, and emerging technologies.",
        img: "/cu/assets/img/mca-cu.png",
        pdf: "/cu/assets/brochures/MCA.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Start your technology career with practical training in coding, data structures, and application development.",
        img: "/cu/assets/img/bca-cu.png",
        pdf: "/cu/assets/brochures/BCA.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Learn business administration, entrepreneurship, and analytical decision-making flexibly online.",
        img: "/cu/assets/img/bba-cu.png",
        pdf: "/cu/assets/brochures/BBA.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC-DEB Approved",
        desc: "Online degrees approved by UGC-DEB, valid across government and corporate sectors.",
        image: "/cu/assets/img/ugc-approvals.png",
      },
      {
        title: "NAAC A+ Grade",
        desc: "Accredited with NAAC A+ status for academic rigor and modern pedagogy.",
        image: "/cu/assets/img/naac-approvals.png",
      },
      {
        title: "NIRF Ranked",
        desc: "Ranked among India's premier higher education institutions by NIRF.",
        image: "/cu/assets/img/nirf-approvals.png",
      },
      {
        title: "WES Recognized",
        desc: "Globally accepted degree credentials suitable for international opportunities.",
        image: "/cu/assets/img/WES-approvals.png",
      },
    ],
  },
  galgotias: {
    name: "Galgotias University Online",
    logo: "/galgotias/assets/images/logo-GU-online.png",
    image: "/galgotias/assets/images/new_galgotias_mobile_img.png",
    badge: "UGC Entitled & NIRF Ranked",
    bannerTitle: "Affordable Higher Education with Galgotias University Online",
    bannerSubtitle:
      "Pursue industry-oriented Online MBA, MCA, BBA, and BCA programs with dedicated placement support and expert mentorship.",
    coursesBullets: ["Online MBA", "Online MCA", "Online BBA", "Online BCA"],
    coursesOptions: ["Online MBA", "Online MCA", "Online BBA", "Online BCA"],
    metaTitle:
      "Galgotias University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Apply for Galgotias University Online MBA, MCA, BBA, and BCA programs. Discover affordable fee structures, structured syllabus, and placements.",
    primaryColor: "#1e3a8a",
    crmSource: "Galgotias Online LP",
    aboutImage: "/galgotias/assets/images/galgotia-about.webp",
    certificateImage: "/galgotias/assets/images/sample-galgotia.webp",
    heroBgDesktop: "/galgotias/assets/images/new_galgotias_desktop_bg.png",
    heroBgMobile: "/galgotias/assets/images/new_galgotias_mobile_bg.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Develop executive business skills and domain specialization with Galgotias University Online MBA.",
        img: "/galgotias/assets/images/mba-galgotia.webp",
        pdf: "/galgotias/assets/brochure/mba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Advance your career in software architecture, cloud platforms, and modern computing.",
        img: "/galgotias/assets/images/mca-galgotia.webp",
        pdf: "/galgotias/assets/brochure/mca.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Build a solid management foundation with industry-relevant business modules and case studies.",
        img: "/galgotias/assets/images/BBA.webp",
        pdf: "/galgotias/assets/brochure/bba.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Gain practical software and IT skills designed for modern tech roles.",
        img: "/galgotias/assets/images/BCA.webp",
        pdf: "/galgotias/assets/brochure/bca.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "Entitled by UGC for delivering credible and widely accepted online degrees.",
        image: "/galgotias/assets/images/ugc.webp",
      },
      {
        title: "NAAC A+",
        desc: "Accredited with NAAC A+ grade demonstrating institutional excellence.",
        image: "/galgotias/assets/images/naacA+.webp",
      },
      {
        title: "NIRF Ranked",
        desc: "Recognized in National Institutional Ranking Framework rankings.",
        image: "/galgotias/assets/images/NIRF.webp",
      },
      {
        title: "NBA Accredited",
        desc: "Quality-assured technical and management education standards.",
        image: "/galgotias/assets/images/NBA.webp",
      },
    ],
  },
  hindustan: {
    name: "Hindustan University Online",
    logo: "/hindustan/assets/img/hindustan_new_logo.png",
    image: "/hindustan/assets/img/hindustan_new_mobile_img.png",
    badge: "NAAC A+ Approved Programs",
    bannerTitle: "Interactive Digital Learning with Hindustan University Online",
    bannerSubtitle:
      "Choose from specialized Online MBA, MCA, BBA, and BCA programs designed to scale your professional skills globally.",
    coursesBullets: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online MA",
      "Online B.Com",
    ],
    coursesOptions: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online MA",
      "Online B.Com",
    ],
    metaTitle:
      "Hindustan University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Explore Hindustan Online - CODE programs. Enroll in UGC-approved Online MBA, MCA, BBA, and BCA courses with interactive digital learning.",
    primaryColor: "#0284c7",
    crmSource: "Hindustan Online LP",
    aboutImage: "/hindustan/assets/img/university.webp",
    certificateImage: "/hindustan/assets/img/degree.webp",
    heroBgDesktop: "/hindustan/assets/img/hindustan_new_Desktop_bg.png",
    heroBgMobile: "/hindustan/assets/img/mobile_new_bg_main.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Advance into leadership roles with Hindustan Online's flexible, industry-aligned MBA program.",
        img: "/hindustan/assets/img/hindustan_mba.jpg",
        pdf: "/hindustan/assets/brochures/hindustan_main_brochure.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Gain deep technical mastery in computer applications, AI, and enterprise software.",
        img: "/hindustan/assets/img/hindustan_mca.jpg",
        pdf: "/hindustan/assets/brochures/hindustan_main_brochure.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Develop business acumen and operational management skills from anywhere.",
        img: "/hindustan/assets/img/hindustan_bba.jpg",
        pdf: "/hindustan/assets/brochures/hindustan_main_brochure.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Build core programming, database, and digital problem-solving skills online.",
        img: "/hindustan/assets/img/hindustan_bca.jpg",
        pdf: "/hindustan/assets/brochures/hindustan_main_brochure.pdf",
      },
      {
        title: "Online MA",
        duration: "24 Months",
        desc: "Expand your humanities and analytical expertise with structured digital coursework.",
        img: "/hindustan/assets/img/hindustan_ma.jpg",
        pdf: "/hindustan/assets/brochures/hindustan_main_brochure.pdf",
      },
      {
        title: "Online B.Com",
        duration: "36 Months",
        desc: "Master accounting, banking, and commerce fundamentals with interactive online modules.",
        img: "/hindustan/assets/img/hindustan_mcom.jpg",
        pdf: "/hindustan/assets/brochures/hindustan_main_brochure.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "Approved by UGC for delivering recognized online degree programs.",
        image: "/hindustan/assets/img/ugc_logo.png",
      },
      {
        title: "NAAC A+",
        desc: "Accredited with NAAC A+ status for academic and digital infrastructure.",
        image: "/hindustan/assets/img/nacc_logo.webp",
      },
      {
        title: "AICTE Approved",
        desc: "Meets national standards for technical and management education.",
        image: "/hindustan/assets/img/aicte_logo.png",
      },
      {
        title: "NIRF Ranked",
        desc: "Ranked among top Indian institutions under NIRF.",
        image: "/hindustan/assets/img/nirf_logo.webp",
      },
    ],
  },
  lpu: {
    name: "LPU Online",
    logo: "/lpu/assets/img/lpu-logo.png",
    image: "/lpu/assets/img/new_lpu_mobile_img.png",
    badge: "NAAC A++ Accredited University",
    bannerTitle: "Transform Your Future with LPU Online",
    bannerSubtitle:
      "Get UGC-entitled Online MBA, MCA, BCA, and BBA degrees featuring live lectures, placement drives, and global alumni network.",
    coursesBullets: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online MA",
      "Online BA",
    ],
    coursesOptions: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online MA",
      "Online BA",
    ],
    metaTitle:
      "LPU Online Degree Programs | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Secure your Online MBA, MCA, BCA, BBA, or BA degree from LPU Online. Learn about flexible exams, UGC approvals, and career support.",
    primaryColor: "#ea580c",
    crmSource: "LPU Online LP",
    aboutImage: "/lpu/assets/img/campus-lpu.webp",
    certificateImage: "/lpu/assets/img/sample-certificate-lpu.webp",
    heroBgDesktop: "/lpu/assets/img/lpu_new_desktop_bg.png",
    heroBgMobile: "/lpu/assets/img/lpu-bg-front-mobile.webp",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Acquire leadership, analytics, and domain expertise with LPU Online's NAAC A++ accredited MBA.",
        img: "/lpu/assets/img/mba-lpu.webp",
        pdf: "/lpu/assets/brochures/MBA.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Master enterprise development, data science, and modern computing systems.",
        img: "/lpu/assets/img/mca-lpu.webp",
        pdf: "/lpu/assets/brochures/MCA.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Build core management capabilities with live weekend classes and industry projects.",
        img: "/lpu/assets/img/bba-lpu.webp",
        pdf: "/lpu/assets/brochures/BBA.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Kickstart your IT career with coding, databases, and full-stack software fundamentals.",
        img: "/lpu/assets/img/bca-lpu.webp",
        pdf: "/lpu/assets/brochures/BCA.pdf",
      },
      {
        title: "Online MA",
        duration: "24 Months",
        desc: "Deepen your academic and analytical skills across postgraduate humanities subjects.",
        img: "/lpu/assets/img/ma-lpu.webp",
        pdf: "/lpu/assets/brochures/MA.pdf",
      },
      {
        title: "Online BA",
        duration: "36 Months",
        desc: "Earn a recognized undergraduate arts degree with flexible self-paced learning.",
        img: "/lpu/assets/img/ba-lpu.webp",
        pdf: "/lpu/assets/brochures/BA.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "Approved by UGC for delivering fully valid online undergraduate and postgraduate degrees.",
        image: "/lpu/assets/img/ugc-lpu.webp",
      },
      {
        title: "NAAC A++",
        desc: "Highest NAAC A++ institutional accreditation reflecting academic excellence.",
        image: "/lpu/assets/img/naac-a++_lpu.webp",
      },
      {
        title: "AICTE Approved",
        desc: "Recognized technical and management curriculum standards.",
        image: "/lpu/assets/img/aicte-lpu.webp",
      },
      {
        title: "NIRF Ranked",
        desc: "Ranked among India's leading universities in NIRF rankings.",
        image: "/lpu/assets/img/nirf-lpu.webp",
      },
    ],
  },
  manipal: {
    name: "Manipal University Online",
    logo: "/manipal/assets/img/manipal_main_logo.png",
    image: "/manipal/assets/img/manipal_new_mobile_img.png",
    badge: "A+ NAAC Accredited Institution",
    bannerTitle: "Empower Your Ambition with Manipal University Online",
    bannerSubtitle:
      "Earn premium Online degrees in MBA, MCA, BBA, and BCA, recognized globally for academic excellence and innovation.",
    coursesBullets: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online M.Com",
      "Online B.Com",
    ],
    coursesOptions: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online M.Com",
      "Online B.Com",
    ],
    metaTitle:
      "Manipal University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Discover Online Manipal degree programs. Find details on Online MBA, MCA, BBA, and BCA admissions, syllabus, and corporate partnerships.",
    primaryColor: "#b91c1c",
    crmSource: "Manipal Online LP",
    aboutImage: "/manipal/assets/img/manipal-about.webp",
    certificateImage: "/assets/images/sample-certificate.webp",
    heroBgDesktop: "/manipal/assets/img/manipal_new_desktop_bg.png",
    heroBgMobile: "/manipal/assets/img/manipal_new_mobile_bg.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Elevate your career with Manipal University Jaipur's globally recognized Online MBA program.",
        img: "/assets/images/mba.jpg",
        pdf: "/manipal/assets/img/manipal_mba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Master modern software engineering, cloud tech, and AI-driven computing.",
        img: "/assets/images/mca.jpg",
        pdf: "/manipal/assets/img/manipal_mca.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Build core managerial and entrepreneurial skills through interactive digital learning.",
        img: "/assets/images/BBA.webp",
        pdf: "/manipal/assets/img/manipal_bba.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Develop practical software, web, and database engineering competencies online.",
        img: "/assets/images/BCA.webp",
        pdf: "/manipal/assets/img/manipal_bca.pdf",
      },
      {
        title: "Online M.Com",
        duration: "24 Months",
        desc: "Deepen expertise in accounting, finance, and global corporate compliance.",
        img: "/manipal/assets/img/multidisciplinary-programs.webp",
        pdf: "/manipal/assets/img/manipal_mcom.pdf",
      },
      {
        title: "Online B.Com",
        duration: "36 Months",
        desc: "Build a solid career foundation in commerce, taxation, and financial management.",
        img: "/manipal/assets/img/world-class-education.webp",
        pdf: "/manipal/assets/img/manipal_bcom.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "UGC-entitled online degrees accepted by employers and universities worldwide.",
        image: "/manipal/assets/img/ugc.webp",
      },
      {
        title: "NAAC A+ Accredited",
        desc: "Awarded NAAC A+ accreditation for academic quality and student outcomes.",
        image: "/manipal/assets/img/naac.webp",
      },
      {
        title: "AICTE Approved",
        desc: "Approved programs aligned with national technical and management standards.",
        image: "/manipal/assets/img/aicte.webp",
      },
      {
        title: "WES Evaluated",
        desc: "Internationally recognized credentials supporting global career mobility.",
        image: "/manipal/assets/img/wes.webp",
      },
    ],
  },
  mu: {
    name: "Mangalayatan University Online",
    logo: "/mu/assets/images/mu-new-logo.png",
    image: "/mu/assets/images/new_mu_mobile_img.png",
    badge: "UGC Entitled Degree Programs",
    bannerTitle: "Flexible Learning with Mangalayatan University Online",
    bannerSubtitle:
      "Advance your learning with Online MBA, MCA, BBA, BCA, M.Com, or BA programs offering rich curriculum and expert faculty.",
    coursesBullets: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online M.Com",
      "Online BA",
    ],
    coursesOptions: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online M.Com",
      "Online BA",
    ],
    metaTitle:
      "Mangalayatan University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Explore Mangalayatan University Online degree courses. Get information on Online MBA, MCA, BBA, and BCA fees, admissions, and syllabus.",
    primaryColor: "#1e3a8a",
    crmSource: "Mangalayatan Online LP",
    aboutImage: "/mu/assets/images/about-mu-img.webp",
    certificateImage: "/assets/images/sample-certificate.webp",
    heroBgDesktop: "/mu/assets/images/mu_new_desktop_bg.png",
    heroBgMobile: "/mu/assets/images/new_mu_mobile_bg.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Develop strategic business acumen and managerial leadership with Mangalayatan University Online.",
        img: "/mu/assets/images/mba-mu.webp",
        pdf: "/mu/assets/brochures/mu_mba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Master software engineering, cloud concepts, and enterprise IT applications.",
        img: "/mu/assets/images/mca-mu.webp",
        pdf: "/mu/assets/brochures/mu_mca.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Gain practical management, marketing, and business operations knowledge online.",
        img: "/mu/assets/images/bba-mu.webp",
        pdf: "/mu/assets/brochures/mu_bba.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Build core programming and computer application skills with flexible digital lectures.",
        img: "/mu/assets/images/bca-mu.webp",
        pdf: "/mu/assets/brochures/mu_bca.pdf",
      },
      {
        title: "Online M.Com",
        duration: "24 Months",
        desc: "Specialize in advanced commerce, accounting, and financial management.",
        img: "/mu/assets/images/mcom-mu.webp",
        pdf: "/mu/assets/brochures/mu_mcom.pdf",
      },
      {
        title: "Online BA",
        duration: "36 Months",
        desc: "Pursue a flexible undergraduate arts degree tailored for working learners.",
        img: "/mu/assets/images/ma-mu.webp",
        pdf: "/mu/assets/brochures/mu_ba.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "Recognized by UGC for delivering valid online degree programs.",
        image: "/mu/assets/images/ugc-mang-66d581c42878a.webp",
      },
      {
        title: "NAAC A+ Grade",
        desc: "NAAC accredited university committed to quality higher education.",
        image: "/mu/assets/images/naac-mangalayatan.webp",
      },
      {
        title: "AICTE Approved",
        desc: "Aligned with national regulatory quality standards.",
        image: "/mu/assets/images/aicte-mang-66d581c1d8a54.webp",
      },
      {
        title: "NIRF Recognized",
        desc: "Recognized institutional quality and learner-focused pedagogy.",
        image: "/mu/assets/images/nirf-mangalayatan.webp",
      },
    ],
  },
  shoolini: {
    name: "Shoolini University Online",
    logo: "/shoolini/assets/img/logo-shoolini.webp",
    image: "/shoolini/assets/img/new_shoolini_mobile_img.png",
    badge: "Top 100 NIRF Ranked University",
    bannerTitle: "Outcome-Based Learning with Shoolini University Online",
    bannerSubtitle:
      "Acquire your Online degree in MBA, MCA, BBA, or BCA, designed by top industry specialists for global career growth.",
    coursesBullets: ["Online MBA", "Online MCA", "Online BBA", "Online BCA"],
    coursesOptions: ["Online MBA", "Online MCA", "Online BBA", "Online BCA"],
    metaTitle:
      "Shoolini University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Admissions open for Shoolini University Online MBA, MCA, BBA, and BCA. Learn from top academic minds with outcome-based online modules.",
    primaryColor: "#be123c",
    crmSource: "Shoolini Online LP",
    aboutImage: "/shoolini/assets/img/university.webp",
    certificateImage: "/assets/images/sample-certificate.webp",
    heroBgDesktop: "/shoolini/assets/img/shoolini_new_desktop_bg.png",
    heroBgMobile: "/shoolini/assets/img/shoolini-bg.webp",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Scale your management career with Shoolini University's outcome-based Online MBA.",
        img: "/shoolini/assets/img/mba-shoolini.webp",
        pdf: "/shoolini/assets/brochures/shoolini_mba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Build high-demand software engineering and AI skills through structured online training.",
        img: "/shoolini/assets/img/mca-shoolini.png",
        pdf: "/shoolini/assets/brochures/shoolini_mca.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Master modern business principles, analytics, and leadership skills online.",
        img: "/shoolini/assets/img/bba-shoolini.webp",
        pdf: "/shoolini/assets/brochures/shoolini_bba.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Develop programming and IT application skills for high-growth tech careers.",
        img: "/shoolini/assets/img/bca-shoolini.webp",
        pdf: "/shoolini/assets/brochures/shoolini_bca.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "Entitled by UGC to award recognized online degrees.",
        image: "/shoolini/assets/img/UGC.webp",
      },
      {
        title: "NAAC A+",
        desc: "Accredited with NAAC A+ grade for academic and research excellence.",
        image: "/shoolini/assets/img/Naac-A+.webp",
      },
      {
        title: "NIRF Top Ranked",
        desc: "Consistently ranked among India's top 100 universities by NIRF.",
        image: "/shoolini/assets/img/nirf.png",
      },
      {
        title: "QS Ranked",
        desc: "Internationally recognized in QS World University Rankings.",
        image: "/shoolini/assets/img/qs.webp",
      },
    ],
  },
  smu: {
    name: "Sikkim Manipal University Online",
    logo: "/smu/assets/img/logo.png",
    image: "/smu/assets/img/new_smu_mobile_img.png",
    badge: "UGC Approved Online Degree",
    bannerTitle: "Ranked Accreditations with Sikkim Manipal University Online",
    bannerSubtitle:
      "Advance your skills with Online MBA, MCA, BBA, and BCA programs recognized across the public and private corporate sectors.",
    coursesBullets: [
      "Online MBA",
      "Online MCA",
      "Online BA",
      "Online B.Com",
      "Online MA",
      "Online M.Com",
    ],
    coursesOptions: [
      "Online MBA",
      "Online MCA",
      "Online BA",
      "Online B.Com",
      "Online MA",
      "Online M.Com",
    ],
    metaTitle:
      "Sikkim Manipal University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Enroll in Sikkim Manipal University Online courses. Get access to online lectures, professional guidance, and top-tier career placements.",
    primaryColor: "#1d4ed8",
    crmSource: "SMU Online LP",
    aboutImage: "/smu/assets/img/university.webp",
    certificateImage: "/assets/images/sample-certificate.webp",
    heroBgDesktop: "/smu/assets/img/smu_new_desktop_bg.png",
    heroBgMobile: "/smu/assets/img/smu_new_mobile_bg.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Gain industry-aligned management capabilities with Sikkim Manipal University Online MBA.",
        img: "/smu/assets/img/mba.jpg",
        pdf: "/smu/assets/img/smu_mba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Build advanced programming, cloud, and application architecture skills.",
        img: "/smu/assets/img/mca.jpg",
        pdf: "/smu/assets/img/smu_mca.pdf",
      },
      {
        title: "Online BA",
        duration: "36 Months",
        desc: "Earn a recognized humanities undergraduate degree with flexible online access.",
        img: "/smu/assets/img/ba.jpg",
        pdf: "/smu/assets/img/smu_ba.pdf",
      },
      {
        title: "Online B.Com",
        duration: "36 Months",
        desc: "Master accounting, economics, and business law completely online.",
        img: "/smu/assets/img/bcom.jpg",
        pdf: "/smu/assets/img/smu_bcom.pdf",
      },
      {
        title: "Online MA",
        duration: "24 Months",
        desc: "Specialize in postgraduate arts and social sciences with expert mentorship.",
        img: "/smu/assets/img/ma.jpg",
        pdf: "/smu/assets/img/smu_ma.pdf",
      },
      {
        title: "Online M.Com",
        duration: "24 Months",
        desc: "Advance your career in corporate finance, taxation, and financial analysis.",
        img: "/smu/assets/img/mcom.jpg",
        pdf: "/smu/assets/img/smu_mcom.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "UGC-entitled online degrees recognized across government and private sectors.",
        image: "/smu/assets/img/UGC.png",
      },
      {
        title: "NAAC A+ Grade",
        desc: "Accredited by NAAC for consistent academic quality and governance.",
        image: "/smu/assets/img/NAAC.png",
      },
      {
        title: "NIRF Ranked",
        desc: "Recognized among India's respected multidisciplinary institutions.",
        image: "/smu/assets/img/NIRF.png",
      },
      {
        title: "WURI Ranked",
        desc: "Globally recognized for innovative higher education practices.",
        image: "/smu/assets/img/WURI_logo.webp",
      },
    ],
  },
  upes: {
    name: "UPES Online",
    logo: "/upes/assets/img/upes-logo-for-lp.png",
    image: "/upes/assets/img/new_upes_mobile_img.png",
    badge: "UGC Approved & NIRF Ranked",
    bannerTitle: "UPES University Online Degree Courses",
    bannerSubtitle:
      "Earn industry-focused Online MBA, BBA, MCA, and BCA degrees with custom specializations in high-growth sectors.",
    coursesBullets: ["Online MBA", "Online BBA", "Online MCA", "Online BCA"],
    coursesOptions: ["Online MBA", "Online BBA", "Online MCA", "Online BCA"],
    metaTitle:
      "UPES Online Degree Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Apply at UPES Online for UGC-approved Online MBA, BBA, MCA, and BCA programs. Enhance your career with high-growth specialized degrees.",
    primaryColor: "#be123c",
    crmSource: "UPES Online LP",
    aboutImage: "/upes/assets/img/university.webp",
    certificateImage: "/assets/images/sample-certificate.webp",
    heroBgDesktop: "/upes/assets/img/upes_new_desktop_bg.png",
    heroBgMobile: "/upes/assets/img/upes_new_mobile_bg.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Build specialized leadership capabilities across energy, logistics, analytics, and management.",
        img: "/upes/assets/img/mba-upes.webp",
        pdf: "/upes/assets/img/mba.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Gain industry-aligned management and business fundamentals tailored for modern careers.",
        img: "/upes/assets/img/bba-upes.webp",
        pdf: "/upes/assets/img/bba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Master cloud computing, cybersecurity, and enterprise software development.",
        img: "/upes/assets/img/mca-card.webp",
        pdf: "/upes/assets/img/mca.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Build strong foundations in software engineering, data systems, and web technologies.",
        img: "/upes/assets/img/bca-upes.webp",
        pdf: "/upes/assets/img/bca.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "UGC-approved online degrees recognized across India and abroad.",
        image: "/upes/assets/img/ugc-upes.webp",
      },
      {
        title: "NAAC A Grade",
        desc: "Accredited by NAAC for academic excellence and industry integration.",
        image: "/upes/assets/img/naac-upes.webp",
      },
      {
        title: "AICTE Approved",
        desc: "Meets national benchmarks for management and technical education.",
        image: "/upes/assets/img/aicte-upes.webp",
      },
      {
        title: "NIRF Ranked",
        desc: "Consistently ranked among India's top universities by NIRF.",
        image: "/upes/assets/img/nirf-upes.webp",
      },
    ],
  },
  uu: {
    name: "Uttaranchal University Online",
    logo: "/uu/assets/img/uttranchal-logo.png",
    image: "/uu/assets/img/new_uu_mobile_img.png",
    badge: "NAAC A+ Approved Online Programs",
    bannerTitle: "Anytime Learning with Uttaranchal University Online",
    bannerSubtitle:
      "Pursue globally aligned Online MBA, MCA, BBA, and BCA programs with live lectures and professional placements.",
    coursesBullets: ["Online MBA", "Online MCA", "Online BBA", "Online BCA"],
    coursesOptions: ["Online MBA", "Online MCA", "Online BBA", "Online BCA"],
    metaTitle:
      "Uttaranchal University Online Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Explore Uttaranchal University Online degree programs. Discover Online MBA, MCA, BBA, and BCA fee structures, syllabus, and reviews.",
    primaryColor: "#047857",
    crmSource: "UU Online LP",
    aboutImage: "/uu/assets/img/about-Uttaranchal.webp",
    certificateImage: "/uu/assets/img/sample-degree-uttaranchal.webp",
    heroBgDesktop: "/uu/assets/img/uu_new_desktop_bg.png",
    heroBgMobile: "/uu/assets/img/uu_new_mobile_bg.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Accelerate your business leadership journey with NAAC A+ accredited Online MBA.",
        img: "/uu/assets/img/mba-uttaranchal.webp",
        pdf: "/uu/assets/brochure/mba-brochure.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Advance your technical expertise in software architecture and computer applications.",
        img: "/uu/assets/img/mca-uttaranchal.webp",
        pdf: "/uu/assets/brochure/mca-brochure.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Learn core management, finance, and business strategy with live online faculty sessions.",
        img: "/uu/assets/img/bba-uttaranchal.webp",
        pdf: "/uu/assets/brochure/bba-brochure.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Build job-ready programming and software skills with flexible online classes.",
        img: "/uu/assets/img/bca-uttaranchal.webp",
        pdf: "/uu/assets/brochure/bca-brochure.pdf",
      },
    ],
    approvalsList: [
      {
        title: "NAAC A+ Accredited",
        desc: "Accredited with NAAC A+ grade for superior academic and digital learning standards.",
        image: "/uu/assets/img/naac-a+.webp",
      },
      {
        title: "AICTE Approved",
        desc: "Curriculum aligned with national technical and management quality standards.",
        image: "/uu/assets/img/aicte.webp",
      },
      {
        title: "QS Ranked",
        desc: "Recognized internationally for institutional performance and student outcomes.",
        image: "/uu/assets/img/qs.png",
      },
      {
        title: "ISO Certified",
        desc: "Quality-certified academic management and online delivery systems.",
        image: "/uu/assets/img/iso.webp",
      },
    ],
  },
  vgu: {
    name: "VGU Online",
    logo: "/vgu/assets/img/vgu_new_logo.png",
    image: "/vgu/assets/img/vgu_new_mobile_img.png",
    badge: "NAAC A+ Accredited Degrees",
    bannerTitle: "Vivekananda Global University Online Programs",
    bannerSubtitle:
      "Acquire your Online UG & PG degrees in MBA, MCA, BBA, and BCA from one of Rajasthan's leading private universities.",
    coursesBullets: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online M.Sc.",
      "Online MA",
    ],
    coursesOptions: [
      "Online MBA",
      "Online MCA",
      "Online BBA",
      "Online BCA",
      "Online M.Sc.",
      "Online MA",
    ],
    metaTitle:
      "VGU Online Degree Courses | Admissions, Fees, and Syllabus – SODE",
    metaDesc:
      "Learn about Vivekananda Global University (VGU) Online courses. Find info on Online MBA, MCA, BBA, and BCA accreditations and admissions.",
    primaryColor: "#2563eb",
    crmSource: "VGU Online LP",
    aboutImage: "/vgu/assets/img/about-image-vgu.webp",
    certificateImage: "/vgu/assets/img/sample-degree-vgu.webp",
    heroBgDesktop: "/vgu/assets/img/vgu_new_Desktop_bg.png",
    heroBgMobile: "/vgu/assets/img/mobile_new_bg_main.png",
    coursesList: [
      {
        title: "Online MBA",
        duration: "24 Months",
        desc: "Build executive business expertise and leadership skills with VGU Online's NAAC A+ MBA.",
        img: "/vgu/assets/img/mba-vgu.webp",
        pdf: "/vgu/assets/brochures/mba.pdf",
      },
      {
        title: "Online MCA",
        duration: "24 Months",
        desc: "Master modern software engineering, databases, and enterprise IT applications.",
        img: "/vgu/assets/img/mca-vgu.webp",
        pdf: "/vgu/assets/brochures/mca.pdf",
      },
      {
        title: "Online BBA",
        duration: "36 Months",
        desc: "Gain a strong foundation in management, entrepreneurship, and business analytics.",
        img: "/vgu/assets/img/bba-vgu.webp",
        pdf: "/vgu/assets/brochures/bba.pdf",
      },
      {
        title: "Online BCA",
        duration: "36 Months",
        desc: "Develop practical coding, web, and application development skills online.",
        img: "/vgu/assets/img/bca-vgu.webp",
        pdf: "/vgu/assets/brochures/bca.pdf",
      },
      {
        title: "Online M.Sc.",
        duration: "24 Months",
        desc: "Advance your quantitative and analytical knowledge in postgraduate science.",
        img: "/vgu/assets/img/msc-vgu.webp",
        pdf: "/vgu/assets/brochures/msc.pdf",
      },
      {
        title: "Online MA",
        duration: "24 Months",
        desc: "Deepen your academic expertise in humanities with flexible online classes.",
        img: "/vgu/assets/img/ma-vgu.webp",
        pdf: "/vgu/assets/brochures/ma.pdf",
      },
    ],
    approvalsList: [
      {
        title: "UGC Entitled",
        desc: "UGC-entitled online degrees recognized across corporate and government employers.",
        image: "/vgu/assets/img/ugc-vgu.webp",
      },
      {
        title: "NAAC A+ Grade",
        desc: "Accredited with NAAC A+ grade for academic quality and student outcomes.",
        image: "/vgu/assets/img/naac-a-1.webp",
      },
      {
        title: "AICTE Approved",
        desc: "Programs aligned with national management and technical standards.",
        image: "/vgu/assets/img/aicte-1.webp",
      },
      {
        title: "QS Ranked",
        desc: "Recognized in QS university ratings for institutional quality.",
        image: "/vgu/assets/img/qs.webp",
      },
    ],
  },
};

export const universityIds = Object.keys(dynamicUniversities);

function buildDefaultFaqs(name: string): FaqItem[] {
  return [
    {
      question: `Are ${name} degrees valid and UGC entitled?`,
      answer: `Yes. ${name} offers UGC-entitled online degree programs that are recognized across private corporates, government opportunities, and higher studies.`,
    },
    {
      question: `How are classes and exams conducted at ${name}?`,
      answer: `Classes are delivered 100% online through live interactive weekend sessions and recorded lectures, with online proctored examinations for working professionals.`,
    },
    {
      question: `Are EMI or flexible fee payment options available?`,
      answer: `Yes, flexible semester-wise and zero-cost EMI payment options are available to help learners finance their education comfortably.`,
    },
    {
      question: `How do I apply for admission to ${name}?`,
      answer: `Fill out the enquiry form on this page to get the official brochure, speak with our academic counselors, verify eligibility, and complete your online application.`,
    },
  ];
}

export function getUniversityData(id: string): UniversityData | undefined {
  const cleanId = id.toLowerCase();
  const entry = dynamicUniversities[cleanId];
  if (!entry) return undefined;

  return {
    id: cleanId,
    name: entry.name,
    logo: entry.logo,
    image: entry.image,
    badge: entry.badge,
    bannerTitle: entry.bannerTitle,
    bannerSubtitle: entry.bannerSubtitle,
    coursesBullets: entry.coursesBullets,
    coursesOptions: entry.coursesOptions.map((option) => ({
      value: option,
      label: option,
    })),
    metaTitle: entry.metaTitle,
    metaDesc: entry.metaDesc,
    theme: {
      primary: entry.primaryColor,
      secondary: "#f59e0b",
      darkBg: "#0f172a",
    },
    highlights: [
      {
        title: "UGC Entitled",
        desc: "Gain highly valued degree credentials recognized globally.",
        icon: "★",
      },
      {
        title: "Flexible Schedule",
        desc: "Balance learning and work with self-paced online modules combined with weekend live sessions.",
        icon: "⏱",
      },
      {
        title: "Alumni Network",
        desc: "Join a distinguished community of leaders and pioneers across the globe.",
        icon: "👥",
      },
      {
        title: "Career Boost",
        desc: "Get resume critique, interview mockups, and career guidance sessions from industry mentors.",
        icon: "💼",
      },
    ],
    stats: [
      { value: "100% Online", label: "Anytime Learning" },
      { value: "UGC Entitled", label: "Accreditation" },
      { value: "Expert Mentorship", label: "Career Guidance" },
    ],
    faq: buildDefaultFaqs(entry.name),
    layoutOrder: ["hero", "stats", "highlights", "lead-form"],
    heroVariant: "split-form",
    highlightsVariant: "grid",
    formName: `${entry.name} Form`,
    crmSource: entry.crmSource,
    utmSourceFallback: `Organic-${cleanId}`,
    utmMediumFallback: `SODE-${cleanId}-landing-page`,
    aboutImage: entry.aboutImage,
    certificateImage: entry.certificateImage,
    heroBgDesktop: entry.heroBgDesktop,
    heroBgMobile: entry.heroBgMobile,
    coursesList: entry.coursesList,
    approvalsList: entry.approvalsList,
  };
}

export function getEnrichedUniversityData(
  id: string,
): EnrichedUniversityData | undefined {
  const base = getUniversityData(id);
  if (!base) return undefined;

  const whyChooseFallbackImages = [
    "/iiitb/img/premier-institute-credibility-iiitb.webp",
    "/iiitb/img/future-ready-ai-learning.webp",
    "/iiitb/img/strong-data-science.webp",
    "/iiitb/img/certificate-iiitb.webp",
    "/iiitb/img/leadership-edge-with-partner.webp",
    "/iiitb/img/hands-on-learning-approach.webp",
  ];

  const whyChooseItems: WhyChooseCard[] =
    base.whyChooseItems ||
    base.highlights.map((h, idx) => ({
      title: h.title,
      desc: h.desc,
      image: whyChooseFallbackImages[idx % whyChooseFallbackImages.length],
      variant: idx % 2 === 0 ? "dark" : "light",
    }));

  return {
    ...base,
    aboutTitle: base.aboutTitle || `About ${base.name} \nOnline Courses`,
    aboutDesc:
      base.aboutDesc ||
      `${base.name} is a premier partner educational institution. Its online courses are designed for working professionals, combining academic rigor with real-world application. Learners gain practical exposure through projects, case studies, and capstones that align skills with current business and technology needs.`,
    aboutImage: base.aboutImage || base.image,
    certificateTitle: base.certificateTitle || `Sample ${base.name} Certificate`,
    certificateDesc:
      base.certificateDesc ||
      `The students who have completed the online courses will receive a degree/certificate from ${base.name}. The curriculum equips you with industry-relevant capabilities to accelerate your professional journey.`,
    certificateImage:
      base.certificateImage || "/assets/images/sample-certificate.webp",
    coursesList: base.coursesList || [],
    approvalsList: base.approvalsList || [],
    whyChooseTitle: base.whyChooseTitle || "WHY CHOOSE?",
    whyChooseSubtitle: base.whyChooseSubtitle || `${base.name} Online Courses`,
    whyChooseItems,
    applyStepsList: base.applyStepsList || [
      {
        number: 1,
        title: "Submit Form",
        desc: "Fill in and submit your application form online",
        colorClass: "orange",
      },
      {
        number: 2,
        title: "Expert's Counseling",
        desc: "You will receive a call from our expert counselor",
        colorClass: "blue",
      },
      {
        number: 3,
        title: "Choose Course",
        desc: "Select the course according to your interest",
        colorClass: "pink",
      },
      {
        number: 4,
        title: "Online Payment",
        desc: "You need to make a smooth online fee submission",
        colorClass: "green",
      },
      {
        number: 5,
        title: "Document Submit",
        desc: "You need to upload all the required verified documents.",
        colorClass: "purple",
      },
      {
        number: 6,
        title: "Admission Confirm",
        desc: "Get Confirmation on your Email & Whatsapp",
        colorClass: "orange",
      },
    ],
    heroBgDesktop:
      base.heroBgDesktop || "/assets/images/iiitb_desktop_new_bg.png",
    heroBgMobile:
      base.heroBgMobile || "/assets/images/mobile_new_bg_main.png",
  };
}
