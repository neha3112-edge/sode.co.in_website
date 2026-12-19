"use client";

import type { EnrichedUniversityData } from "@/lib/universities-data";
import { getAssetPath } from "@/lib/utils";

interface UniversityCompareProps {
  data: EnrichedUniversityData;
  onOpenCompare: () => void;
}

export default function UniversityCompare({
  data,
  onOpenCompare,
}: UniversityCompareProps) {
  return (
    <div className="compare_Section">
      <div className="compare_box">
        <h2>Still Confused?</h2>
        <h4>Compare {data.name} with Top UGC-DEB Approved Universities</h4>
        <button
          type="button"
          className="compare_btn cursor-pointer border-0 bg-transparent"
          onClick={onOpenCompare}
        >
          <img
            src={getAssetPath("/assets/images/arrow.gif")}
            alt="Arrow pointing to compare"
          />
        </button>
      </div>
    </div>
  );
}
