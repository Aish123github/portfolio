import type { Metadata } from "next";
import CurricularActivities from "@/components/sections/CurricularActivities";
import { SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Curricular Activities | ${SITE_CONFIG.name}`,
  description:
    "Curricular activities managed by Aastha Kumari including stage anchoring, club events, and campus announcements.",
};

export default function ActivitiesPage() {
  return <CurricularActivities />;
}
