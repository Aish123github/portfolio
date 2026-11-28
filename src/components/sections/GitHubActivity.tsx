"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Activity,
  AlertCircle,
  ExternalLink,
  FolderGit2,
  GitFork,
  RefreshCw,
  Star,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { SITE_CONFIG } from "@/data/portfolio";
import type {
  GitHubActivityResponse,
  GitHubContributionDay,
} from "@/types/github";

interface GitHubActivityProps {
  data: GitHubActivityResponse | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#161B22] border-white/[0.06]",
  1: "bg-[#0E4429] border-[#0E4429]",
  2: "bg-[#006D32] border-[#006D32]",
  3: "bg-[#26A641] border-[#26A641]",
  4: "bg-[#39D353] border-[#39D353]",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDateLabel(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function buildWeeks(days: GitHubContributionDay[]) {
  if (days.length === 0) return { weeks: [], monthMarkers: [] };

  const weeks: Array<Array<GitHubContributionDay | null>> = [];
  const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  let currentWeek: Array<GitHubContributionDay | null> = Array(
    firstDayOfWeek
  ).fill(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  const monthMarkers: Array<{ weekIndex: number; label: string }> = [];
  let lastMonth = -1;

  weeks.forEach((week, weekIndex) => {
    const firstValidDay = week.find((d) => d !== null);
    if (!firstValidDay) return;
    const month = new Date(`${firstValidDay.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth) {
      monthMarkers.push({ weekIndex, label: MONTH_NAMES[month] });
      lastMonth = month;
    }
  });

  return { weeks, monthMarkers };
}

export default function GitHubActivity({
  data,
  isLoading,
  error,
  onRetry,
}: GitHubActivityProps) {
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const { weeks, monthMarkers } = useMemo(
    () => buildWeeks(data?.contributions?.days ?? []),
    [data?.contributions?.days]
  );

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      {/* Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
            GitHub Integration
          </p>
          <h2
            id="github-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#E8E6ED] sm:text-3xl"
          >
            GitHub Activity &amp; Repositories
          </h2>
          <p className="mt-2 text-sm text-[#96939F] sm:text-base">
            Live public repositories, contribution graph, and activity from{" "}
            <span className="font-mono text-[#E8E6ED]">
              @{SITE_CONFIG.githubUsername}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {data?.profile && (
            <span className="rounded-xl border border-[#B7A9D6]/18 bg-[#25242E] px-3.5 py-2 font-mono text-xs text-[#E8E6ED]">
              {data.profile.publicRepos} public{" "}
              {data.profile.publicRepos === 1 ? "repo" : "repos"}
            </span>
          )}
          <button
            type="button"
            onClick={onRetry}
            disabled={isLoading}
            aria-label="Refresh GitHub activity"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B7A9D6]/20 bg-[#25242E] px-3 py-2 text-xs font-medium text-[#96939F] transition-colors hover:border-[#B7A9D6]/45 hover:text-[#E8E6ED] disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#B7A9D6]/25 bg-[#25242E] px-4 py-2 text-xs font-semibold text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/55 hover:text-[#D2C8E5] sm:text-sm"
          >
            <GitHubIcon className="h-4 w-4 text-[#B7A9D6]" />
            <span>View Profile</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#96939F]" />
          </a>
        </div>
      </motion.div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div
          aria-busy="true"
          aria-label="Loading GitHub activity"
          className="mt-8 space-y-6"
        >
          <div className="h-48 animate-pulse rounded-2xl border border-[#B7A9D6]/12 bg-[#25242E]/80" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-36 animate-pulse rounded-2xl border border-[#B7A9D6]/12 bg-[#25242E]/80"
              />
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <div
          role="alert"
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#B7A9D6]/20 bg-[#25242E] p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B7A9D6]" />
            <div>
              <p className="text-sm font-semibold text-[#E8E6ED]">
                Couldn&apos;t load live GitHub data
              </p>
              <p className="mt-1 text-xs text-[#96939F] sm:text-sm">{error}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#B7A9D6] px-4 py-2 text-xs font-semibold text-[#17171D] transition-colors hover:bg-[#D2C8E5]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B7A9D6]/25 bg-[#17171D] px-4 py-2 text-xs font-medium text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/50"
            >
              <span>Open GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#B7A9D6]" />
            </a>
          </div>
        </div>
      )}

      {/* Loaded Content */}
      {!isLoading && !error && data && (
        <div className="mt-8 space-y-8">
          {data.partialError && (
            <p className="rounded-xl border border-[#B7A9D6]/18 bg-[#25242E]/70 px-4 py-2.5 text-xs text-[#96939F]">
              {data.partialError}
            </p>
          )}

          {/* Contribution Activity Graph */}
          {data.contributions && weeks.length > 0 && (
            <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#0D1117] p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="text-sm font-medium text-[#E8E6ED]">
                  {data.contributions.totalLabel}
                </p>
                <p className="min-h-4 font-mono text-xs text-[#39D353]">
                  {hoveredDay
                    ? hoveredDay.tooltip
                    : "Hover or focus a square to inspect day activity"}
                </p>
              </div>

              <div className="mt-4 overflow-x-auto pb-2">
                <div className="inline-block min-w-full">
                  {/* Month Labels */}
                  <div className="mb-1.5 flex gap-[3px] pl-0.5 text-[10px] text-[#96939F]">
                    {weeks.map((_, weekIdx) => {
                      const marker = monthMarkers.find(
                        (m) => m.weekIndex === weekIdx
                      );
                      return (
                        <div key={weekIdx} className="w-[11px] shrink-0">
                          {marker ? marker.label : ""}
                        </div>
                      );
                    })}
                  </div>

                  {/* 53-week x 7-day Heatmap Grid */}
                  <div className="flex gap-[3px]">
                    {weeks.map((week, weekIdx) => (
                      <div
                        key={weekIdx}
                        className="flex flex-col gap-[3px] shrink-0"
                      >
                        {week.map((day, dayIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              title={day.tooltip}
                              aria-label={day.tooltip}
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              onFocus={() => setHoveredDay(day)}
                              onBlur={() => setHoveredDay(null)}
                              className={`h-[11px] w-[11px] rounded-[2px] border transition-transform duration-100 hover:scale-125 focus-visible:outline-1 focus-visible:outline-[#39D353] ${
                                LEVEL_STYLES[day.level]
                              }`}
                            />
                          ) : (
                            <span
                              key={`empty-${weekIdx}-${dayIdx}`}
                              className="h-[11px] w-[11px]"
                              aria-hidden="true"
                            />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-[#96939F]">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((level) => (
                  <span
                    key={level}
                    className={`h-[10px] w-[10px] rounded-[2px] border ${LEVEL_STYLES[level]}`}
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          )}

          {/* Public Repositories */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#E8E6ED]">
                Public Repositories
              </h3>
              <span className="font-mono text-xs text-[#96939F]">
                Sorted by latest push
              </span>
            </div>

            {data.repos.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {data.repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B7A9D6]/40"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <FolderGit2 className="h-4 w-4 shrink-0 text-[#B7A9D6]" />
                          <h4 className="truncate text-sm font-semibold text-[#E8E6ED] transition-colors group-hover:text-[#D2C8E5]">
                            {repo.name}
                          </h4>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#96939F] transition-colors group-hover:text-[#D2C8E5]" />
                      </div>

                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#96939F] sm:text-sm">
                        {repo.description || "Repository hosted on GitHub."}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#B7A9D6]/10 pt-3 text-xs text-[#96939F]">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="inline-flex items-center gap-1.5 text-[#E8E6ED]/90">
                            <span className="h-2 w-2 rounded-full bg-[#B7A9D6]" />
                            <span>{repo.language}</span>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-[#B7A9D6]/80" />
                          <span>{repo.stars}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5 text-[#B7A9D6]/80" />
                          <span>{repo.forks}</span>
                        </span>
                      </div>

                      <span className="font-mono text-[11px]">
                        {formatDateLabel(repo.updatedAt)}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-6 text-sm text-[#96939F]">
                No public repositories found right now.
              </div>
            )}
          </div>

          {/* Recent Public Activity */}
          <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#B7A9D6]" />
              <h3 className="text-base font-semibold text-[#E8E6ED]">
                Recent Public Activity
              </h3>
            </div>

            {data.events.length > 0 ? (
              <ul className="mt-4 divide-y divide-[#B7A9D6]/10">
                {data.events.map((event) => (
                  <li
                    key={event.id}
                    className="flex flex-col justify-between gap-1 py-2.5 text-xs sm:flex-row sm:items-center sm:text-sm"
                  >
                    <p className="text-[#96939F]">
                      {event.label}{" "}
                      <a
                        href={event.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#E8E6ED] underline-offset-4 hover:text-[#D2C8E5] hover:underline"
                      >
                        {event.repoName}
                      </a>
                    </p>
                    <span className="shrink-0 font-mono text-[11px] text-[#96939F]">
                      {formatDateLabel(event.createdAt)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-[#96939F] sm:text-sm">
                No recent public events in GitHub&apos;s recent event window.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
