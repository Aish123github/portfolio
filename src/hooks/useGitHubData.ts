"use client";

import { useCallback, useEffect, useState } from "react";
import type { GitHubActivityResponse } from "@/types/github";

interface UseGitHubDataResult {
  data: GitHubActivityResponse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useGitHubData(): UseGitHubDataResult {
  const [data, setData] = useState<GitHubActivityResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/github", {
          signal: controller.signal,
        });

        const body = (await response.json()) as GitHubActivityResponse & {
          error?: string;
        };

        if (!response.ok) {
          throw new Error(
            body.error || "Unable to load GitHub activity right now."
          );
        }

        setData(body);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load GitHub activity right now."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [reloadTick]);

  return { data, isLoading, error, refetch };
}
