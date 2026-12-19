import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import UniversityHeader from "./components/UniversityHeader";
import UniversityFooter from "./components/UniversityFooter";
import { getEnrichedUniversityData } from "@/lib/universities-data";
import "./iiitb.css";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ university: string }>;
}

export default async function UniversityLayout({
  children,
  params,
}: LayoutProps) {
  const { university } = await params;
  const data = getEnrichedUniversityData(university);

  if (!data) {
    notFound();
  }

  const themeStyles = {
    "--primary-color": data.theme.primary,
    "--secondary-color": data.theme.secondary,
    "--dark-bg": data.theme.darkBg,
  } as React.CSSProperties;

  return (
    <div className="uni-page iiitb-scope" style={themeStyles}>
      <UniversityHeader data={data} />
      <main className="flex-1">{children}</main>
      <UniversityFooter />
    </div>
  );
}
