"use client";

import { useState } from "react";
import Link from "next/link";
import type { EnrichedUniversityData } from "@/lib/universities-data";
import { getAssetPath } from "@/lib/utils";

export default function UniversityHeader({
  data,
}: {
  data: EnrichedUniversityData;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="top-navbar">
        <div className="logo">
          <Link className="des_logo" href={`/${data.id}`}>
            <img
              src={getAssetPath("/assets/images/new_sode_tm_logo.png")}
              style={{ maxHeight: "38px", width: "auto" }}
              alt="SODE Logo"
            />
          </Link>
        </div>

        <div className="header_menu">
          <ul className="header_menu_list">
            <li>
              <a href="#main-courses">Courses</a>
            </li>
            <li>
              <a href="#approvals">Approvals</a>
            </li>
            <li>
              <a href="#about-section">About</a>
            </li>
            <li>
              <a href="#faqs">FAQ</a>
            </li>
          </ul>
        </div>

        <button
          type="button"
          className={`mobile-toggle ${mobileMenuOpen ? "active" : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
          aria-expanded={mobileMenuOpen}
        >
          <div className="hamburger-icon">
            <span />
            <span />
            <span />
          </div>
        </button>
      </div>

      <div className={`mobile-dropdown ${mobileMenuOpen ? "open" : ""}`}>
        <ul className="mobile-menu-list">
          <li>
            <a
              href="#main-courses"
              onClick={() => setMobileMenuOpen(false)}
            >
              Courses
            </a>
          </li>
          <li>
            <a
              href="#approvals"
              onClick={() => setMobileMenuOpen(false)}
            >
              Approvals
            </a>
          </li>
          <li>
            <a
              href="#about-section"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#faqs"
              onClick={() => setMobileMenuOpen(false)}
            >
              FAQ
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
