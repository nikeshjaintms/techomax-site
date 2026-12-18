"use client";

import React from "react";
import { useRouter } from "next/navigation";
import MobileAppDevelopmentPage from "@/components/services/MobileAppDevelopmentPage";

export default function MobileAppDevRoute() {
  const router = useRouter();

  const handleContact = () => {
    router.push("/contact");
  };

  const handleServices = () => {
    router.push("/services");
  };

  return (
    <MobileAppDevelopmentPage
      onNavigateToContact={handleContact}
      onNavigateToServices={handleServices}
    />
  );
}
