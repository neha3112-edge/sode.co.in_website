"use client";

import type { EnrichedUniversityData } from "@/lib/universities-data";
import { getAssetPath } from "@/lib/utils";

interface UniversityCertificateProps {
  data: EnrichedUniversityData;
  onOpenEnquire: () => void;
}

export default function UniversityCertificate({
  data,
  onOpenEnquire,
}: UniversityCertificateProps) {
  return (
    <section id="sample-certificate" className="certificate-slider-section">
      <div className="certificate-display">
        <img
          src={getAssetPath(data.certificateImage)}
          alt={`${data.name} Sample Certificate`}
        />
      </div>

      <div className="certificate-content">
        <h2 className="whitespace-pre-line">{data.certificateTitle}</h2>
        <p className="description">{data.certificateDesc}</p>
        <button
          type="button"
          className="get-degree-btn enquireNowBtn cursor-pointer"
          onClick={onOpenEnquire}
        >
          Get Degree <span className="arrow">→</span>
        </button>
      </div>
    </section>
  );
}
