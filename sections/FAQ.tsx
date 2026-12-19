"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

const faqs = [
  {
    q: "Are the degrees and certificates from these programmes globally recognised?",
    a: "Yes. All partner universities listed on SODE are accredited by recognised international or national bodies—such as AACSB, ACBSP, and relevant British, Swiss, and US higher-education agencies—ensuring global credibility for your credentials.",
  },
  {
    q: "What documents are typically required during the application process?",
    a: "Applicants generally need academic transcripts and certificates for Class 10, Class 12, Bachelor’s degree, and Master’s degree (if applicable), along with a valid government-issued photo ID (such as an Aadhaar Card or Passport) and a recent passport-size photograph. Programmes with work-experience prerequisites also require experience letters or a current employment certificate.",
  },
  {
    q: "Is there an entrance exam required to enroll in executive education programmes?",
    a: "Most executive and certification programmes do not require a standardized entrance exam. Admissions are primarily based on academic qualifications (a Bachelor’s or Master’s degree), relevant work experience, and profile review.",
  },
  {
    q: "Are there any scholarships or financing options available for programmes listed on SODE?",
    a: "While merit-based fee waivers vary by university and cohort, SODE offers flexible financing options—including No-Cost EMI—allowing learners to split their tuition into manageable monthly installments across the programme duration.",
  },
  {
    q: "Are these degrees and certifications valid in India and internationally?",
    a: "Yes. International partner institutions such as Golden Gate University (AACSB-accredited), Rushford Business School (QS 5-Star rated), and Edgewood University (ACBSP-accredited) hold recognised global accreditations. In India, premier partner institutions like IITs and IIMs are autonomous Institutes of National Importance recognised by the Government of India.",
  },
  {
    q: "What is the minimum work experience required to enroll in Executive Management & Certification programmes?",
    a: "SODE offers a diverse portfolio spanning Management, Leadership, Data Science, AI, HR, and Digital Marketing. While early-career certifications are open to fresh graduates, most Executive Management and Leadership programmes require 3 to 8+ years of professional work experience, depending on the programme and partner institution.",
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faqs"
      className="py-16 scroll-mt-10 md:py-24 bg-white overflow-hidden"
    >
      <Container className="max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading and description */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <h2 className="text-5xl md:text-[64px] font-extrabold text-[#1d3557] tracking-tight leading-none">
              FAQs
            </h2>
            <h3 className="text-xl md:text-[22px] font-bold text-[#1d3557] mt-4 leading-tight">
              Frequently Asked Questions
            </h3>
            <p className="text-gray-500 font-medium mt-3 text-sm md:text-[14px] leading-relaxed max-w-sm">
              Still deciding? Book a no-pressure call and we&apos;ll map the
              right path with you.
            </p>
          </div>

          {/* Right Column: Dynamic FAQ accordion list */}
          <div className="lg:col-span-7 space-y-4 w-full">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`border rounded-xl transition-all duration-300 bg-white ${
                    isOpen ? "border-slate-300 shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                    onClick={() => toggle(idx)}
                  >
                    <span className="font-semibold text-slate-800 text-[12px] md:text-[14px] leading-snug pr-4">
                      <span className="font-extrabold text-slate-800 mr-1.5">
                        Q{idx + 1}.
                      </span>
                      {faq.q}
                    </span>
                    <span className="text-[#A66E38] text-[20px] font-light shrink-0 transition-transform duration-300 select-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-75 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-5 text-gray-600 text-xs md:text-[13px] leading-relaxed font-medium border-t border-slate-50 pt-4">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
