"use client";

import { useState } from "react";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import FormWrapper, {
  type FormCourseOption,
} from "@/components/forms/FormWrapper";
import { getAssetPath } from "@/lib/utils";

/* =========================================================
   SODE COURSE OPTIONS
========================================================= */

const SODE_COURSE_OPTIONS: FormCourseOption[] = [
  /* =========================
     DOCTORATE
  ========================== */

  {
    value: "__DOCTORATE__",
    label: "Doctorate ━━",
    disabled: true,
  },
  {
    value: "DBA",
    label: "DBA",
  },

  /* =========================
     CERTIFICATIONS
  ========================== */

  {
    value: "__CERTIFICATION__",
    label: "Certifications ━━",
    disabled: true,
  },
  {
    value: "CERTIFICATE",
    label: "Certificate Programme in Strategic AI for Business Professionals",
  },
  {
    value: "CERTIFICATE",
    label: "HRM & Analytics Professional Certificate",
  },
  {
    value: "CERTIFICATE",
    label: "Professional Certificate Programme in Data Science and Agentic AI",
  },
  {
    value: "CERTIFICATE",
    label: "Executive Post Graduate Certificate Programme in Data Science & AI",
  },
  {
    value: "CERTIFICATE",
    label: "Professional Certificate Programme in Fintech in the Age of AI",
  },
  {
    value: "CERTIFICATE",
    label: "Advanced Certificate in Digital Marketing & Communication",
  },
  {
    value: "CERTIFICATE",
    label: "Advanced Certificate in Digital Brand Communication Strategy",
  },

  /* =========================
     EXECUTIVE PROGRAMS
  ========================== */

  {
    value: "__EXECUTIVE_PROGRAMS__",
    label: "Executive Programmes ━━",
    disabled: true,
  },
  {
    value: "PG PROGRAMS",
    label: "Executive Programme in Generative AI & Agentic AI for Leaders",
  },
  {
    value: "PG PROGRAMS",
    label: "Executive Post Graduate Programme in Applied AI and Agentic AI",
  },
  {
    value: "PG PROGRAMS",
    label: "Chief Technology Officer & AI Leadership Programme",
  },
  {
    value: "PG PROGRAMS",
    label: "Chief Data & AI Officer Programme",
  },

  /* =========================
     MASTERS
  ========================== */

  {
    value: "__MASTER__",
    label: "Masters ━━",
    disabled: true,
  },
  {
    value: "MBA",
    label: "MBA",
  },
  {
    value: "MSC",
    label: "M.Sc. Data Science",
  },
  {
    value: "MSC",
    label: "M.Sc. Machine Learning & AI",
  },

  /* =========================
     DIPLOMA
  ========================== */

  {
    value: "__DIPLOMA__",
    label: "Diploma ━━",
    disabled: true,
  },
  {
    value: "DIPLOMA",
    label: "Executive Diploma in Machine Learning & Artificial Intelligence",
  },
  {
    value: "DIPLOMA",
    label: "Executive Diploma in Data Science & Artificial Intelligence",
  },

  /* =========================
     DUAL DEGREE
  ========================== */

  {
    value: "__DUAL_DEGREE__",
    label: "Dual Degree ━━",
    disabled: true,
  },
  {
    value: "MBA+DBA",
    label: "MBA + DBA",
  },
];

/* =========================================================
   TABS
========================================================= */

const tabs = [
  {
    id: "all",
    label: "All Programmes",
  },
  {
    id: "doctorate",
    label: "Doctorate",
  },
  {
    id: "certification",
    label: "Certifications",
  },
  {
    id: "executive",
    label: "Executive Programmes",
  },
  {
    id: "master",
    label: "Masters",
  },
  {
    id: "diploma",
    label: "Diploma",
  },
  {
    id: "dual-degree",
    label: "Dual Degree",
  },
];

/* =========================================================
   PROGRAMS
========================================================= */

const programs = [
  /* =========================
     DOCTORATE PROGRAMS
  ========================== */

  {
    category: "doctorate",
    image: "/assets/images/docrorate-1.png",
    logo: "/assets/images/ggu-logo.jpg",
    title: "Doctor of Business Administration",
    university: "Golden Gate University",
    description:
      "Professionals can elevate their executive leadership capabilities with an elite online DBA. The business doctorate online through Golden Gate DBA drives strategic impact and growth.",
    duration: "27 Months",
    eligibility:
      "Master’s Degree or Bachelor’s Degree with 5+ years of work experience.",
    brochureUrl: "/assets/pdf/ggu_dba.pdf",
  },
  {
    category: "doctorate",
    image: "/assets/images/docrorate-2.png",
    logo: "/assets/images/rushford-logo.jpg",
    title: "Doctor of Business Administration",
    university: "Rushford University",
    description:
      "The programme empowers executive leadership through Rushford DBA. This elite online DBA delivers strategic advantage through business doctorate online learning, which is globally recognised.",
    duration: "36 Months",
    eligibility:
      "Master’s Degree or Bachelor’s Degree with 3+ years of work experience.",
    brochureUrl: "/assets/pdf/rushford_dba.pdf",
  },
  {
    category: "doctorate",
    image: "/assets/images/docrorate-3.png",
    logo: "/assets/images/esgci-logo.jpg",
    title: "Doctor of Business Administration",
    university: "ESGCI",
    description:
      "Professionals get an edge to elevate leadership through ESGCI's Online DBA. This business doctorate for working professionals helps them in pursuing executive, elite, strategic growth.",
    duration: "24 Months",
    eligibility:
      "Master’s Degree or Bachelor’s Degree with 3+ years of work experience.",
    brochureUrl: "/assets/pdf/esgci_dba.pdf",
  },
  {
    category: "doctorate",
    image: "/assets/images/docrorate-4.png",
    logo: "/assets/images/ssbm-logo.jpg",
    title: "Doctor of Business Administration",
    university: "SSBM",
    description:
      "Executives scale their executive leadership through SSBM Geneva Online DBA. This strategic doctorate for working professionals helps in seeking elite doctorate online advancement.",
    duration: "36 Months",
    eligibility:
      "Bachelor's Degree with a minimum of 5 years of experience or Master's degree.",
    brochureUrl: "/assets/pdf/ssbm_dba.pdf",
  },
  {
    category: "doctorate",
    image: "/assets/images/docrorate-5.png",
    logo: "/assets/images/edgewood-logo.jpg",
    title: "Doctor of Business Administration",
    university: "Edgewood University",
    description:
      "Leaders redefine leadership excellence through Edgewood University Online DBA. This strategic doctorate online for working professionals worldwide enhances their abilities, impacting organisational growth.",
    duration: "24 Months",
    eligibility: "Master's Degree",
    brochureUrl: "/assets/pdf/edgewood_dba.pdf",
  },

  /* =========================
     CERTIFICATION PROGRAMS
  ========================== */

  {
    category: "certification",
    image: "/assets/images/Certificate Programme in Strategic AI for Business Professionals - IIMK.webp",
    logo: "/assets/images/iim-logo.jpg",
    title: "Certificate Programme in Strategic AI for Business Professionals",
    university: "IIM Kozhikode",
    description:
      "The Certificate Programme in Strategic AI for Business Professionals by IIM Kozhikode equips business leaders with skills in Generative AI, Agentic AI, AI strategy, enterprise automation, governance and business transformation.",
    duration: "6 Months",
    eligibility: "Bachelor's degree with a minimum of 3 years of work experience",
    brochureUrl: "/iimk/ai-strategic-course/assets/brochures/main_brochure.pdf",
  },
  {
    category: "certification",
    image: "/assets/images/certification-1.webp",
    logo: "/assets/images/iim-logo.jpg",
    title: "HRM & Analytics Professional Certificate",
    university: "IIM Kozhikode",
    description:
      "The Online HR Analytics helps professionals to gain Hr Analytics certification and gain expertise in workforce decision making and people analytics certification from IIM Kozhikode.",
    duration: "6 Months",
    eligibility: "Bachelor’s degree (Min. 3 yr Work Exp)",
    brochureUrl: "/assets/pdf/iim_main_brochure.pdf",
  },
  {
    category: "certification",
    image: "/assets/images/certification-2.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Professional Certificate Programme in Data Science and Agentic AI",
    university: "IIIT Bangalore",
    description:
      "The Professional Certificate Programme in Data Science and Agentic AI by IIIT Bangalore develops practical skills in Python, SQL, Machine Learning, Business Analytics, Generative AI and autonomous AI-powered applications.",
    duration: "6 Months",
    eligibility: "Bachelor's degree or final-year undergraduate students",
    brochureUrl: "/assets/pdf/IIITB_PCP_in_DS_with_GI.pdf",
  },
  {
    category: "certification",
    image: "/assets/images/certification-3.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Executive Post Graduate Certificate Programme in Data Science & AI",
    university: "IIIT Bangalore",
    description:
      "This helps to gain credentials in both artificial intelligence certification and data analytics certification, offering in-depth knowledge in Data Science and ML.",
    duration: "6 Months",
    eligibility: "Bachelor’s or Master’s Degree",
    brochureUrl: "/assets/pdf/IIITB_EPGC_DS_AI.pdf",
  },
  {
    category: "certification",
    image: "/assets/images/fintech-img.jpeg",
    logo: "/assets/images/iitkgp-logo.jpg",
    title: "Professional Certificate Programme in Fintech in the Age of AI",
    university: "IIT Kharagpur",
    description:
      "The Professional Certificate Programme in Fintech in the Age of AI by IIT Kharagpur helps professionals understand AI-driven financial services, digital banking, blockchain, fintech innovation, risk management and financial product development.",
    duration: "6 Months",
    eligibility: "Bachelor's or Master's degree",
    brochureUrl: "/assets/pdf/IITKGP_Fintech_Brochure.pdf",
  },
  {
    category: "certification",
    image: "/assets/images/certification-5.webp",
    logo: "/assets/images/mica-logo.jpg",
    title: "Advanced Certificate in AI-Powered Digital Marketing & Communication",
    university: "MICA",
    description:
      "The Advanced Certificate in AI-Powered Digital Marketing & Communication by MICA develops practical skills in AI-driven marketing, SEO, social media, performance advertising, branding, marketing automation and analytics.",
    duration: "4 Months",
    eligibility: "Bachelor's degree from a recognized university",
    brochureUrl: "/assets/pdf/mica_digital_marketing_and_communication.pdf",
  },
  {
    category: "certification",
    image: "/assets/images/certification-6.webp",
    logo: "/assets/images/mica-logo.jpg",
    title: "Advanced Certificate in Digital Brand Communication Strategy",
    university: "MICA",
    description:
      "The programme strengthens strategic brand management capabilities through MICA's Advanced Certificate, enterprising brand-building programme and communication strategy programme expertise.",
    duration: "7 Months",
    eligibility: "Bachelor’s Degree",
    brochureUrl: "/assets/pdf/mica_digital_brand_communication_strategy.pdf",
  },

  /* =========================
     EXECUTIVE PROGRAMS
  ========================== */

  {
    category: "executive",
    image: "/assets/images/executive-1.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Executive Programme in Generative AI & Agentic AI for Leaders",
    university: "IIIT Bangalore",
    description:
      "The Executive Programme in Generative AI & Agentic AI for Leaders by IIIT Bangalore equips business leaders with skills in AI strategy, enterprise automation, AI governance, implementation and digital transformation.",
    duration: "5 Months",
    eligibility: "Bachelor's or Master's degree with at least 50% marks & minimum 4 years of work experience",
    brochureUrl:
      "/assets/pdf/iiitb_Executive_Program_in_Generative_AI_for_Leaders.pdf",
  },
  {
    category: "executive",
    image: "/assets/images/executive-2.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Executive Post Graduate Programme in Applied AI and Agentic AI",
    university: "IIIT Bangalore",
    description:
      "This certification programme helps future-ready professionals advance their careers with an agentic AI programme and an applied AI programme, gaining AI agents certification.",
    duration: "30 Weeks",
    eligibility: "Bachelor's or Master’s Degree",
    brochureUrl: "/assets/pdf/IIITB_Applied_AI_and_Agentic_AI.pdf",
  },
  {
    category: "executive",
    image: "/assets/images/executive-3.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Chief Technology Officer & AI Leadership Programme",
    university: "IIIT Bangalore",
    description:
      "The Chief Technology Officer programme empowers leaders through a technology management programme focused on digital transformation leadership.",
    duration: "6 Months",
    eligibility: "Bachelor's or Master’s Degree (Min. 8 years Work Experience)",
    brochureUrl: "/assets/pdf/IIITB_CTOAI_leadership_program.pdf",
  },
  {
    category: "executive",
    image: "/iim-udaipur/chief-data-and-AI-officer-programme/img/course-6.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Chief Data & AI Officer Programme",
    university: "IIIT Bangalore (with IIM Udaipur)",
    description:
      "The Chief Data & AI Officer Programme by IIIT Bangalore and IIM Udaipur equips senior professionals with expertise in enterprise data strategy, AI governance, data monetisation, analytics and strategic business leadership.",
    duration: "6 Months",
    eligibility: "Bachelor's degree with minimum 8 years of work experience",
    brochureUrl:
      "/iim-udaipur/chief-data-and-AI-officer-programme/img/CDAIO_leadership_program.pdf",
  },

  /* =========================
     MASTER PROGRAMS
  ========================== */

  {
    category: "master",
    image: "/assets/images/master-1.webp",
    logo: "/assets/images/ggu-logo.jpg",
    title: "Master of Business Administration",
    university: "Golden Gate University",
    description:
      "This elite educational programme of Golden Gate University's online MBA advances careers for working professionals. This features fast track global MBA programme with online flexibility and leadership focus development.",
    duration: "13 Months",
    eligibility: "Bachelor's Degree",
    brochureUrl: "/assets/pdf/ggu_mba.pdf",
  },
  {
    category: "master",
    image: "/assets/images/master-2.webp",
    logo: "/assets/images/liverpool-logo.png",
    title: "Master of Business Administration",
    university: "Liverpool Business School",
    description:
      "Professionals can accelerate growth through Liverpool Business Schools online MBA, designed for working professionals. It helps in seeking one year executive MBA online with additional months for specialisations, equipping advancement globally.",
    duration: "18 Months",
    eligibility: "Bachelor's Degree",
    brochureUrl: "/assets/pdf/ssbm_main_brochure.pdf",
  },
  {
    category: "master",
    image: "/assets/images/MBA - Edgewood.webp",
    logo: "/assets/images/edgewood-logo.jpg",
    title: "Master of Business Administration",
    university: "Edgewood University",
    description:
      "The MBA programme by Edgewood University develops advanced business management skills in strategic leadership, corporate finance, marketing, business analytics, organizational behavior and data-driven decision-making.",
    duration: "14 Months",
    eligibility: "Bachelor's degree with a minimum of 50% marks",
    brochureUrl: "/assets/pdf/Edgewood_University_MBA_Program_Brochure.pdf",
  },
  {
    category: "master",
    image: "/assets/images/master-3.webp",
    logo: "/assets/images/liverpool-iiitb-logo.png",
    title: "M.Sc. Data Science",
    university: "LJMU + IIIT Bangalore",
    description:
      "This programme transforms the expertise of learners with LJMU and IITB's Master’s in data science. Overall, this MSc Data Science online learning offers industry-ready analytics skills.",
    duration: "18 Months",
    eligibility: "Bachelor’s degree",
    brochureUrl: "/assets/pdf/liverpool_mba.pdf",
  },
  {
    category: "master",
    image: "/assets/images/master-4.webp",
    logo: "/assets/images/liverpool-iiitb-logo.png",
    title: "M.Sc. Machine Learning & AI",
    university: "LJMU + IIIT Bangalore",
    description:
      "Professionals lead innovation through LJMU and IITB artificial intelligence master’s programme. This is a blended master’s in AI and ML with an advanced skill set and global excellence.",
    duration: "18 Months",
    eligibility: "Bachelor’s degree",
    brochureUrl: "/assets/pdf/iiitb_msc_ds.pdf",
  },
  {
    category: "diploma",
    image: "/assets/images/master-5.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Executive Diploma in Machine Learning & Artificial Intelligence",
    university: "IIIT Bangalore",
    description:
      "This Master programme is in emerging technologies and offers expertise in Machine learning through IIIT Bangalore. This artificial intelligence diploma integrates machine learning certification and deep learning programme concepts for leadership roles.",
    duration: "18 Months",
    eligibility: "Bachelor’s or Master’s Degree",
    brochureUrl: "/assets/pdf/iiitb_msc_ml_ai.pdf",
  },
  {
    category: "diploma",
    image: "/assets/images/Executive Diploma in Data Science & Artificial Intelligence - IIITB.webp",
    logo: "/assets/images/iiitb-logo.jpg",
    title: "Executive Diploma in Data Science & Artificial Intelligence",
    university: "IIIT Bangalore",
    description:
      "The Executive Diploma in Data Science & Artificial Intelligence by IIIT Bangalore equips learners with practical skills in Python, SQL, Machine Learning, Deep Learning, Big Data, Generative AI and Data Analytics.",
    duration: "12 Months",
    eligibility: "Bachelor's or master's degree in any discipline with a minimum of 50% marks",
    brochureUrl: "/assets/pdf/IIITB_EPGC_DS_AI.pdf",
  },

  /* =========================
     MASTER PROGRAMS
  ========================== */

  {
    category: "dual-degree",
    image: "/assets/images/docrorate-6.png",
    logo: "/assets/images/edgewood-logo.jpg",
    title: "MBA + DBA",
    university: "Edgewood University",
    description:
      "Learners accelerate executive leadership through Edgewood University Online MBA + DBA. This combined degree of online DBA and online MBA curates knowledge of business, finance and management.",
    duration: "30 Months",
    eligibility: "Bachelor’s degree",
    brochureUrl: "/assets/pdf/edgewood_dba_mba.pdf",
  },
  {
    category: "dual-degree",
    image: "/assets/images/MBA + DBA - GGU.webp",
    logo: "/assets/images/ggu-logo.jpg",
    title: "MBA + DBA",
    university: "Golden Gate University",
    description:
      "The MBA + DBA programme by Golden Gate University combines advanced business management with doctoral-level research, developing expertise in strategic leadership, business analytics, innovation and executive decision-making.",
    duration: "36 Months",
    eligibility: "Bachelor's degree in any discipline",
    brochureUrl: "/assets/pdf/GGU_MBA_to_DBA_Pathway_Program_Brochure.pdf",
  },

];

/* =========================================================
   PREMIUM PROGRAMS
========================================================= */

export function PremiumPrograms() {
  const [activeTab, setActiveTab] = useState("all");

  const [activeModal, setActiveModal] = useState<"brochure" | "apply" | null>(
    null,
  );

  const [selectedProgram, setSelectedProgram] = useState<
    (typeof programs)[0] | null
  >(null);

  const filteredPrograms =
    activeTab === "all"
      ? programs
      : programs.filter((program) => program.category === activeTab);

  /* =========================================================
     GET BROCHURE
  ========================================================= */

  const handleGetBrochure = (program: (typeof programs)[0]) => {
    sessionStorage.setItem("brochureUrl", getAssetPath(program.brochureUrl));

    setSelectedProgram(program);
    setActiveModal("brochure");
  };

  /* =========================================================
     APPLY NOW
  ========================================================= */

  const handleApplyNow = (program: (typeof programs)[0]) => {
    setSelectedProgram(program);
    setActiveModal("apply");
  };

  /* =========================================================
     CLOSE MODAL
  ========================================================= */

  const closeModal = () => {
    setActiveModal(null);
    setSelectedProgram(null);
  };

  return (
    <section
      id="courses"
      className="py-16 md:py-24 bg-[#f5f4ec] scroll-mt-10 overflow-hidden"
    >
      <Container className="max-w-7xl">
        {/* Title & Subtitle */}

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[40px] font-extrabold text-[#1d3557] leading-tight mb-3">
            Top Certification &amp; Online Degree Programmes
          </h2>

          <p className="text-gray-600 text-sm md:text-base font-semibold">
            Find the credential that moves your career
          </p>
        </div>

        {/* Tabs Buttons Flex container */}

        <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-2 md:gap-2.5 mb-12 max-w-6xl mx-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 md:px-4.5 md:py-2.5 rounded-full font-bold text-xs md:text-sm whitespace-nowrap transition-all duration-300 cursor-pointer border select-none ${isActive
                  ? "bg-[#A66E38] text-white border-transparent shadow-[0_4px_12px_rgba(166,110,56,0.3)]"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Cards Flex Grid */}

        <div
          key={activeTab}
          className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto animate-fade-in"
        >
          {filteredPrograms.map((item, index) => (
            <div
              key={`${item.title}-${item.university}-${index}`}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-3xl shadow-[0_15px_35px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col transform transition duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden animate-fade-in"
            >
              {/* Card Image */}

              <div className="relative w-full h-40 shrink-0">
                <Image
                  src={getAssetPath(item.image)}
                  alt={item.title}
                  fill
                  className="object-cover rounded-3xl"
                />
              </div>

              <div className="pt-0 pb-6 px-6 flex flex-col grow text-left relative">
                {/* Institution Logo overlay */}

                <div className="mb-5 -mt-7.5 rounded-[10px] shadow-[0_2px_8px_rgba(0,0,0,0.15)] w-[55%] p-2 bg-white relative z-10 flex items-center justify-center h-18 border border-slate-100">
                  <div className="relative w-full h-15">
                    <Image
                      src={getAssetPath(item.logo)}
                      alt={item.university}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Course Title */}

                <h3 className="text-[14px] font-bold text-[#1d3557] leading-snug mb-3">
                  {item.title}
                </h3>

                {/* University Name */}

                <div className="flex items-center gap-2 text-[#A66E38] text-[13px] font-bold mb-4 select-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 fill-current"
                  >
                    <path d="M335.9 84.2C326.1 78.6 314 78.6 304.1 84.2L80.1 212.2C67.5 219.4 61.3 234.2 65 248.2C68.7 262.2 81.5 272 96 272H128V480L76.8 518.4C68.7 524.4 64 533.9 64 544C64 561.7 78.3 576 96 576H544C561.7 576 576 561.7 576 544C576 533.9 571.3 524.4 563.2 518.4L512 480V272H544C558.5 272 571.2 262.2 574.9 248.2C578.6 234.2 572.4 219.4 559.8 212.2L335.9 84.2ZM464 272V480H400V272H464ZM352 272V480H288V272H352ZM240 272V480H176V272H240ZM320 160C337.7 160 352 174.3 352 192C352 209.7 337.7 224 320 224C302.3 224 288 209.7 288 192C288 174.3 302.3 160 320 160Z" />
                  </svg>

                  <span>{item.university}</span>
                </div>

                {/* Description */}

                <p className="text-gray-500 text-[11px] leading-relaxed grow font-medium mb-4">
                  {item.description}
                </p>

                {/* Specs Section */}

                <div className="border-t border-gray-100 pt-4 mb-6 space-y-1.5 mt-auto">
                  <div className="flex items-start text-[10px] text-gray-600 font-semibold">
                    <span className="text-[#A66E38] font-bold mr-2 text-[14px] leading-none">
                      |
                    </span>

                    <span className="text-gray-500 font-medium shrink-0">
                      Duration :
                    </span>

                    <span className="text-[#1C293F] font-bold ml-1">
                      {item.duration}
                    </span>
                  </div>

                  <div className="flex items-start text-[10px] text-gray-600 font-semibold leading-relaxed">
                    <span className="text-[#A66E38] font-bold mr-2 text-[14px] leading-none">
                      |
                    </span>

                    <span className="text-gray-500 font-medium shrink-0">
                      Eligibility :
                    </span>

                    <span className="text-[#1C293F] font-bold ml-1">
                      {item.eligibility}
                    </span>
                  </div>
                </div>

                {/* Buttons Action Grid */}

                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <button
                    type="button"
                    onClick={() => handleGetBrochure(item)}
                    className="flex items-center justify-center gap-1.5 border border-[#1d3557] text-[#1d3557] font-bold py-2.5 px-3 rounded-lg text-[12px] transition duration-300 hover:bg-[#1d3557] hover:text-white active:scale-[0.98] cursor-pointer"
                  >
                    Get Brochure
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApplyNow(item)}
                    className="flex items-center justify-center gap-1.5 bg-[#1d3557] text-white border border-[#1d3557] font-bold py-2.5 px-3 rounded-lg text-[12px] transition duration-300 hover:bg-[#14243c] active:scale-[0.98] cursor-pointer"
                  >
                    Apply Now
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* =====================================================
          FORM MODAL
      ====================================================== */}

      {activeModal && selectedProgram && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs transition-opacity duration-300">
          <div
            role="presentation"
            className="absolute inset-0 animate-fade-in"
            onClick={closeModal}
          />

          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full relative shadow-2xl overflow-y-auto max-h-[90vh] z-10 transition-transform duration-300 scale-100 animate-scale-in">
            <FormWrapper
              title={
                activeModal === "brochure"
                  ? "Download Brochure"
                  : "Get 1 to 1 Expert Guidance"
              }
              subtitle={
                activeModal === "brochure"
                  ? "Enter your details to download the brochure"
                  : "Start your application journey today"
              }
              onClose={closeModal}
              defaultCourse=""
              courseOptions={SODE_COURSE_OPTIONS}
              formNameOverride={
                activeModal === "brochure"
                  ? `SODE Premium Program Brochure Form - ${selectedProgram.title}`
                  : `SODE Premium Program Apply Form - ${selectedProgram.title}`
              }
              sourceOverride="SODE"
              utmSourceFallback="Organic"
              utmMediumFallback="SODE_Organic"
              submitButtonText={
                activeModal === "brochure" ? "Download Brochure" : "Apply Now"
              }
              submitButtonClassName="bg-[#1d3557] hover:bg-[#14243c]"
              isBrochureForm={activeModal === "brochure"}
              brochureUrl={
                activeModal === "brochure"
                  ? getAssetPath(selectedProgram.brochureUrl)
                  : ""
              }
              redirectUrl="/thank-you"
            />
          </div>
        </div>
      )}
    </section>
  );
}
