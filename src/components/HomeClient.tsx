"use client";

import { useState } from "react";
import ContactModal from "@/components/contact/ContactModal";
import DeveloperTerminal from "@/components/sections/DeveloperTerminal";
import GitHubActivity from "@/components/sections/GitHubActivity";
import Hero from "@/components/sections/Hero";
import QuickStats from "@/components/sections/QuickStats";
import { useGitHubData } from "@/hooks/useGitHubData";

export default function HomeClient() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { data: githubData, isLoading, error, refetch } = useGitHubData();

  return (
    <>
      <Hero onOpenContact={() => setIsContactOpen(true)} />
      <DeveloperTerminal onOpenContact={() => setIsContactOpen(true)} />
      <QuickStats publicRepos={githubData?.profile?.publicRepos} />
      <GitHubActivity
        data={githubData}
        isLoading={isLoading}
        error={error}
        onRetry={refetch}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
