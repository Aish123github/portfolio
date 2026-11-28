export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface GitHubEventItem {
  id: string;
  type: string;
  label: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
}

export interface GitHubContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  tooltip: string;
}

export interface GitHubContributions {
  totalLabel: string;
  days: GitHubContributionDay[];
}

export interface GitHubActivityResponse {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  events: GitHubEventItem[];
  contributions: GitHubContributions | null;
  partialError?: string;
}
