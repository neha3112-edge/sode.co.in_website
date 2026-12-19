"use client";

export default function DisclaimerContent({ }: {
    onClose?: () => void;
}) {
    return (
        <div className="space-y-4 text-left">
            {/* HEADER */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800">
                    Disclaimer
                </h2>
                <div className="h-px bg-gray-300 mt-3" />
            </div>
            {/* TOP TEXT */}
            <p className="text-sm text-gray-700 leading-relaxed">
                <span className="px-1">
                    This information is provided by DistanceEducationSchool.com, under the legal entity of{" "}
                    <strong>SODE Counselling Services LLP</strong>, registered with the{" "}
                    <strong>Ministry of Corporate Affairs</strong>, with the main objective of providing
                    information, guidance, and counseling services about {" "}
                    <strong>UGC-DEB approved universities in India and international universities that hold relevant accreditation or recognition in their respective countries.</strong></span>{" "}
                <span>
                    We do not act as a university or an admission authority.
                </span>
            </p>

            {/* SECTION TITLE */}
            <h3 className="text-lg font-semibold text-gray-800">
                Essential Points
            </h3>

            {/* BULLETS */}
            <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
                <li className="px-1">
                    All university names, logos, and trademarks used are for informational purposes only.
                </li>
                <li className="px-1">
                    Our role is to provide updates, information, and guidance on universities.
                </li>
                <li className="px-1">
                    We do not charge students any fees for counseling or guidance.
                </li>
                <li className="px-1">
                    We do not issue degrees, mark sheets, or certificates.
                </li>
                <li className="px-1">
                    Our aim is to offer free and unbiased counseling.
                </li>
                <li className="px-1">
                    We respect the integrity and reputation of all universities.
                </li>
                <li className="px-1">
                    Users are encouraged to verify information from official portals.
                </li>
                <li className="px-1">
                    Our services are transparent, legal, and purely for student support.
                </li>
            </ul>
        </div>
    );
}