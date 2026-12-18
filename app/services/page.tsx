"use client";

import React from "react";
import { useRouter } from "next/navigation";
import ServicesHero from "@/components/services/ServicesHero";
import FourServiceCategories from "@/components/services/FourServiceCategories";
import ServicesLandingCTA from "@/components/services/ServicesLandingCTA";
import TrustedBy from "@/components/about/TrustedBy";

import CompanyAtAGlance from "@/components/about/CompanyAtAGlance";

export default function ServicesPage() {
  const router = useRouter();

  const handleStartProject = () => {
    router.push("/contact");
  };

  const handleExploreServices = () => {
    const el = document.getElementById("four-services-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectService = (
    page:
      | "service-mobile"
      | "service-web"
      | "service-qa"
      | "service-design"
      | "services"
  ) => {
    const routeMap: Record<string, string> = {
      "service-mobile": "/services/mobile-app-development",
      "service-web": "/services/website-development",
      "service-qa": "/services/quality-assurance",
      "service-design": "/services/product-design",
      services: "/services",
    };
    const destination = routeMap[page] || "/services";
    router.push(destination);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-blue-600/20 selection:text-blue-600 overflow-clip">
      <ServicesHero
        onStartProject={handleStartProject}
        onExploreServices={handleExploreServices}
      />
      <TrustedBy />
      <div id="four-services-section">
        <FourServiceCategories
          onSelectService={(page) =>
            handleSelectService(
              page as
                | "service-mobile"
                | "service-web"
                | "service-qa"
                | "service-design"
            )
          }
        />
      </div>
      <CompanyAtAGlance />

      <ServicesLandingCTA onContactUs={handleStartProject} />
    </div>
  );
}
