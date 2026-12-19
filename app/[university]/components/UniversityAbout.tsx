"use client";

import type { EnrichedUniversityData } from "@/lib/universities-data";
import { getAssetPath } from "@/lib/utils";

interface UniversityAboutProps {
  data: EnrichedUniversityData;
  onOpenEnquire: () => void;
}

export default function UniversityAbout({
  data,
  onOpenEnquire,
}: UniversityAboutProps) {
  return (
    <section id="about-section" className="about-section">
      <div className="about-container">
        <div className="about-image">
          <img
            src={getAssetPath(data.aboutImage)}
            alt={`${data.name} Campus`}
          />
        </div>
        <div className="about-content">
          <h2 className="whitespace-pre-line">{data.aboutTitle}</h2>
          <span className="underline" />
          <p>{data.aboutDesc}</p>
          <div className="about-actions">
            <button
              type="button"
              className="btn red enquireNowBtn"
              onClick={onOpenEnquire}
            >
              <i className="fa fa-phone" aria-hidden="true" /> Request Call Back
            </button>
            <button
              type="button"
              className="btn outline enquireNowBtn"
              onClick={onOpenEnquire}
            >
              Get 1:1 FREE Counseling
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
