"use client";

import Link from "next/link";
import type { EnrichedUniversityData } from "@/lib/universities-data";
import FormWrapper from "@/components/forms/FormWrapper";
import { getAssetPath } from "@/lib/utils";

interface UniversityHeroProps {
  data: EnrichedUniversityData;
  onOpenBrochure: (pdfPath: string) => void;
}

export default function UniversityHero({
  data,
  onOpenBrochure,
}: UniversityHeroProps) {
  return (
    <div
      id="hero-section"
      style={
        {
          "--hero-bg-desktop": `url(${getAssetPath(data.heroBgDesktop)})`,
          "--hero-bg-mobile": `url(${getAssetPath(data.heroBgMobile)})`,
        } as React.CSSProperties
      }
    >
      <div className="container">
        <div className="banner">
          <div className="banner-info">
            <div className="un_image_container">
              <Link href={`/${data.id}`}>
                <img
                  src={getAssetPath(data.logo)}
                  alt={`${data.name} Logo`}
                  style={{ maxHeight: "65px", width: "auto" }}
                />
              </Link>
            </div>

            <h2 className="whitespace-pre-line">{data.bannerTitle}</h2>

            <h1>
              {data.name} <br />
              Online Programs
            </h1>

            <div className="new_banner_heading">
              Online Programs via <span className="underline_text">SODE</span>
            </div>

            <div className="banner_lists">
              <ul>
                {(data.heroBullets || data.coursesBullets)
                  .slice(0, 4)
                  .map((bullet, idx) => (
                    <li key={idx}>
                      <i className="fa fa-check-square-o" aria-hidden="true" />{" "}
                      {bullet}
                    </li>
                  ))}
              </ul>
            </div>

            <button
              type="button"
              className="btn brochure downloadBrochureBtn"
              onClick={() =>
                onOpenBrochure(data.coursesList[0]?.pdf || "")
              }
            >
              Download Brochure{" "}
              <i className="fa fa-download" aria-hidden="true" />
            </button>
          </div>

          <div className="col-md-3 custom_img_section" style={{ padding: 0 }}>
            <img
              src={getAssetPath(data.image)}
              alt={`${data.name} Student Graphic`}
            />
          </div>

          <div className="banner-form">
            <div
              id="form"
              className="w-full max-w-sm md:max-w-md bg-white p-6 rounded-2xl shadow-xl border border-gray-100 text-slate-800"
            >
              <FormWrapper
                title="Enquire Now"
                subtitle="Academic Experts will assist you!"
                courseOptions={data.coursesOptions}
                formNameOverride={data.formName}
                utmSourceFallback={data.utmSourceFallback}
                utmMediumFallback={data.utmMediumFallback}
                sourceOverride={data.crmSource}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
