"use client";

import React from "react";
import { useRouter } from "next/navigation";
import QualityAssurancePage from "@/components/services/QualityAssurancePage";

export default function QARoute() {
  const router = useRouter();

  const handleContact = () => {
    router.push("/contact");
  };

  const handleServices = () => {
    router.push("/services");
  };

  return (
    <QualityAssurancePage
      onNavigateToContact={handleContact}
      onNavigateToServices={handleServices}
    />
  );
}
