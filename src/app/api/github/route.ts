import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/portfolio";
import type {
  GitHubActivityResponse,
  GitHubContributionDay,
  GitHubContributions,
  GitHubEventItem,
  GitHubProfile,
  GitHubRepo,
} from "@/types/github";

interface RawGitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface RawGitHubEvent {
  id: string;
  type: string;
  repo?: { name?: string };
  payload?: {
    ref_type?: string;
    commits?: Array<unknown>;
    action?: string;
  };
  created_at: string;
}

function formatEventLabel(event: RawGitHubEvent): string {
  switch (event.type) {
    case "PushEvent": {
      const count = event.payload?.commits?.length;
      return count
        ? `Pushed ${count} commit${count > 1 ? "s" : ""} to`
        : "Pushed code to";
    }
    case "CreateEvent":
      return `Created ${event.payload?.ref_type ?? "item"} in`;
    case "PublicEvent":
      return "Made repository public:";
    case "WatchEvent":
      return "Starred";
    case "ForkEvent":
      return "Forked";
    case "PullRequestEvent":
      return `${event.payload?.action ?? "Updated"} pull request in`;
    case "IssuesEvent":
      return `${event.payload?.action ?? "Updated"} issue in`;
    default:
      return `${event.type.replace(/Event$/, "")} on`;
  }
}

function parseContributionsHtml(html: string): GitHubContributions | null {
  const headingMatch = html.match(
    /<h2[^>]*id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>|<h2[^>]*class="f4 text-normal mb-2"[^>]*>([\s\S]*?)<\/h2>/i
  );
  const rawHeading = headingMatch?.[1] || headingMatch?.[2] || "";
  const totalLabel =
    rawHeading.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() ||
    "Contribution activity";

  // Map each <tool-tip for="cell-id">text</tool-tip>
  const tooltipMap = new Map<string, string>();
  const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    tooltipMap.set(tipMatch[1], tipMatch[2].trim());
  }

  // Extract each <td ...> day cell
  const days: GitHubContributionDay[] = [];
  const tdRegex = /<td\b[^>]*>/g;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="([0-4])"/);
    if (!dateMatch || !levelMatch) continue;

    const idMatch = tag.match(/\bid="([^"]+)"/);
    const date = dateMatch[1];
    const level = Number(levelMatch[1]) as 0 | 1 | 2 | 3 | 4;
    const tooltip =
      (idMatch && tooltipMap.get(idMatch[1])) || `Activity on ${date}`;

    days.push({ date, level, tooltip });
  }

  if (days.length === 0) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));
  return { totalLabel, days };
}

interface GraphQlContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE";
}

interface GraphQlContributionsResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: GraphQlContributionDay[];
          }>;
        };
      };
    };
  };
}

function mapGraphQlLevel(
  level: GraphQlContributionDay["contributionLevel"]
): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

async function fetchContributionsGraphQl(
  username: string,
  token: string,
  signal: AbortSignal
): Promise<GitHubContributions | null> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "aastha-kumari-portfolio",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    cache: "no-store",
    signal,
  });

  if (!response.ok) return null;

  const json = (await response.json()) as GraphQlContributionsResponse;
  const calendar = json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) return null;

  const days: GitHubContributionDay[] = [];
  for (const week of calendar.weeks) {
    for (const day of week.contributionDays) {
      const count = day.contributionCount;
      const tooltip =
        count === 0
          ? `No contributions on ${day.date}`
          : `${count} contribution${count === 1 ? "" : "s"} on ${day.date}`;

      days.push({
        date: day.date,
        level: mapGraphQlLevel(day.contributionLevel),
        tooltip,
      });
    }
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  return {
    totalLabel: `${calendar.totalContributions} contributions in the last year`,
    days,
  };
}

export async function GET() {
  const username = SITE_CONFIG.githubUsername;
  const token = process.env.GITHUB_TOKEN?.trim();
  const apiHeaders: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "aastha-kumari-portfolio",
  };

  // Optional server-only token for higher rate limits & private contribution counts (never exposed to client)
  if (token) {
    apiHeaders.Authorization = `Bearer ${token}`;
  }

  const signal = AbortSignal.timeout(8000);

  const [userRes, reposRes, eventsRes, graphQlContrib, publicContribRes] =
    await Promise.allSettled([
      fetch(`https://api.github.com/users/${username}`, {
        headers: apiHeaders,
        cache: "no-store",
        signal,
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=pushed&per_page=6`,
        {
          headers: apiHeaders,
          cache: "no-store",
          signal,
        }
      ),
      fetch(
        `https://api.github.com/users/${username}/events/public?per_page=6`,
        {
          headers: apiHeaders,
          cache: "no-store",
          signal,
        }
      ),
      token
        ? fetchContributionsGraphQl(username, token, signal)
        : Promise.resolve(null),
      fetch(`https://github.com/users/${username}/contributions`, {
        headers: { "User-Agent": "aastha-kumari-portfolio" },
        cache: "no-store",
        signal,
      }),
    ]);

  let profile: GitHubProfile | null = null;
  let repos: GitHubRepo[] = [];
  let events: GitHubEventItem[] = [];
  let contributions: GitHubContributions | null = null;
  const warnings: string[] = [];

  if (userRes.status === "fulfilled" && userRes.value.ok) {
    const raw = (await userRes.value.json()) as RawGitHubUser;
    profile = {
      login: raw.login,
      name: raw.name,
      avatarUrl: raw.avatar_url,
      htmlUrl: raw.html_url,
      publicRepos: raw.public_repos,
      followers: raw.followers,
      following: raw.following,
    };
  } else {
    warnings.push("profile");
  }

  if (reposRes.status === "fulfilled" && reposRes.value.ok) {
    const rawRepos = (await reposRes.value.json()) as RawGitHubRepo[];
    if (Array.isArray(rawRepos)) {
      repos = rawRepos.map((repo) => ({
        id: repo.id,
        name: repo.name,
        htmlUrl: repo.html_url,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
      }));
    }
  } else {
    warnings.push("repositories");
  }

  if (eventsRes.status === "fulfilled" && eventsRes.value.ok) {
    const rawEvents = (await eventsRes.value.json()) as RawGitHubEvent[];
    if (Array.isArray(rawEvents)) {
      events = rawEvents.slice(0, 5).map((event) => {
        const repoName = event.repo?.name ?? username;
        return {
          id: event.id,
          type: event.type,
          label: formatEventLabel(event),
          repoName,
          repoUrl: `https://github.com/${repoName}`,
          createdAt: event.created_at,
        };
      });
    }
  }

  if (graphQlContrib.status === "fulfilled" && graphQlContrib.value) {
    contributions = graphQlContrib.value;
  } else if (
    publicContribRes.status === "fulfilled" &&
    publicContribRes.value.ok
  ) {
    const html = await publicContribRes.value.text();
    contributions = parseContributionsHtml(html);
  } else {
    warnings.push("contributions");
  }

  if (!profile && repos.length === 0 && !contributions) {
    return NextResponse.json(
      {
        error:
          "Unable to reach GitHub right now. You can still view the profile directly on GitHub.",
      },
      { status: 502 }
    );
  }

  const payload: GitHubActivityResponse = {
    profile,
    repos,
    events,
    contributions,
    partialError:
      warnings.length > 0
        ? `Some GitHub sections (${warnings.join(", ")}) are temporarily unavailable.`
        : undefined,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
