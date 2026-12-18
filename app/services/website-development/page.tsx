"use client";

import React from "react";
import { useRouter } from "next/navigation";
import WebsiteDevelopmentPage from "@/components/services/WebsiteDevelopmentPage";

export default function WebsiteDevRoute() {
  const router = useRouter();

  const handleContact = () => {
    router.push("/contact");
  };

  const handleServices = () => {
    router.push("/services");
  };

  return (
    <WebsiteDevelopmentPage
      onNavigateToContact={handleContact}
      onNavigateToServices={handleServices}
    />
  );
}
