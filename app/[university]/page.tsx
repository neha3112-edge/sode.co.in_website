import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getEnrichedUniversityData,
  universityIds,
} from "@/lib/universities-data";
import UniversityLandingPageClient from "./components/UniversityLandingPageClient";

interface PageProps {
  params: Promise<{ university: string }>;
}

export async function generateStaticParams() {
  return universityIds.map((university) => ({ university }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { university } = await params;
  const data = getEnrichedUniversityData(university);

  if (!data) {
    return {};
  }

  return {
    metadataBase: new URL("https://sode.co.in"),
    title: data.metaTitle,
    description: data.metaDesc,
    alternates: {
      canonical: `https://sode.co.in/${data.id}`,
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDesc,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDesc,
      images: [data.image],
    },
  };
}

export default async function UniversityPage({ params }: PageProps) {
  const { university } = await params;
  const data = getEnrichedUniversityData(university);

  if (!data) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${data.name} Online Programs`,
    description: data.metaDesc,
    provider: {
      "@type": "EducationalOrganization",
      name: "SODE",
      sameAs: "https://sode.co.in",
    },
    hasCourseInstance: data.coursesBullets.map((courseName) => ({
      "@type": "CourseInstance",
      courseMode: "Online",
      name: courseName,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <UniversityLandingPageClient data={data} />
    </>
  );
}
