import { Mail } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#B7A9D6]/12 bg-[#17171D]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-[#96939F] sm:flex-row sm:px-6 lg:px-8">
        <p>
          Designed &amp; built by{" "}
          <span className="font-medium text-[#E8E6ED]">{SITE_CONFIG.name}</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-1.5 text-[#96939F] transition-colors hover:text-[#D2C8E5]"
          >
            <Mail className="h-3.5 w-3.5 text-[#B7A9D6]" />
            <span>{SITE_CONFIG.email}</span>
          </a>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#96939F] transition-colors hover:text-[#D2C8E5]"
          >
            <GitHubIcon className="h-4 w-4 text-[#B7A9D6]" />
            <span>@{SITE_CONFIG.githubUsername}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
