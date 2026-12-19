"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import type { EnrichedUniversityData } from "@/lib/universities-data";
import UniversityHero from "./UniversityHero";
import UniversityApprovals from "./UniversityApprovals";
import UniversityCourses from "./UniversityCourses";
import UniversityWhyChoose from "./UniversityWhyChoose";
import UniversityStats from "./UniversityStats";
import UniversityAbout from "./UniversityAbout";
import UniversityCertificate from "./UniversityCertificate";
import UniversityCTA from "./UniversityCTA";
import UniversityCompare from "./UniversityCompare";
import UniversitySteps from "./UniversitySteps";
import UniversityFaq from "./UniversityFaq";
import UniversityStickyWidgets from "./UniversityStickyWidgets";

export default function UniversityLandingPageClient({
  data,
}: {
  data: EnrichedUniversityData;
}) {
  const [isEnquireOpen, setIsEnquireOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [selectedBrochureUrl, setSelectedBrochureUrl] = useState(
    data.coursesList[0]?.pdf || "",
  );
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isCouponOpen, setIsCouponOpen] = useState(false);

  const midScrollRef = useRef<HTMLDivElement>(null);
  const [couponTriggered, setCouponTriggered] = useState(false);

  const triggerCouponConfetti = useCallback(() => {
    setIsCouponOpen(true);
    confetti({
      particleCount: 180,
      spread: 100,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors: ["#FFD700", "#FFC107", "#FFB300", "#2ecc71"],
    });
  }, []);

  useEffect(() => {
    const trigger = midScrollRef.current;
    if (!trigger) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !couponTriggered) {
            setCouponTriggered(true);
            triggerCouponConfetti();
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [couponTriggered, triggerCouponConfetti]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;
      const scrolledPercentage = (window.scrollY / scrollableHeight) * 100;

      if (scrolledPercentage >= 50 && !couponTriggered) {
        setCouponTriggered(true);
        triggerCouponConfetti();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [couponTriggered, triggerCouponConfetti]);

  const handleOpenBrochure = (pdfPath: string) => {
    sessionStorage.setItem("brochureUrl", pdfPath);
    setSelectedBrochureUrl(pdfPath);
    setIsBrochureOpen(true);
  };

  return (
    <div className="bg-white text-black min-h-screen relative font-sans">
      <UniversityHero data={data} onOpenBrochure={handleOpenBrochure} />

      <UniversityApprovals data={data} />

      <UniversityCourses
        data={data}
        onOpenBrochure={handleOpenBrochure}
        onOpenEnquire={() => setIsEnquireOpen(true)}
      />

      <UniversityWhyChoose data={data} />

      <div id="midScrollTrigger" ref={midScrollRef} style={{ height: "1px" }} />

      <UniversityStats data={data} />

      <UniversityAbout
        data={data}
        onOpenEnquire={() => setIsEnquireOpen(true)}
      />

      <UniversityCertificate
        data={data}
        onOpenEnquire={() => setIsEnquireOpen(true)}
      />

      <UniversitySteps data={data} />

      <UniversityFaq data={data} />

      <UniversityCTA
        onOpenEnquire={() => setIsEnquireOpen(true)}
      />

      <UniversityCompare
        data={data}
        onOpenCompare={() => setIsCompareOpen(true)}
      />

      <UniversityStickyWidgets
        data={data}
        isEnquireOpen={isEnquireOpen}
        setIsEnquireOpen={setIsEnquireOpen}
        isBrochureOpen={isBrochureOpen}
        setIsBrochureOpen={setIsBrochureOpen}
        selectedBrochureUrl={selectedBrochureUrl}
        isCompareOpen={isCompareOpen}
        setIsCompareOpen={setIsCompareOpen}
        isCouponOpen={isCouponOpen}
        setIsCouponOpen={setIsCouponOpen}
        triggerCouponConfetti={triggerCouponConfetti}
      />
    </div>
  );
}
