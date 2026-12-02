"use client";

import { useState, useEffect } from "react";
import { OS_DOWNLOADS, OSDownloadInfo, OperatingSystem } from "./detectOS";

const GITHUB_REPO = "axel-molina/DiscNativePro";
const CACHE_KEY = "dnp_latest_version_v4";
const FALLBACK_TAG = "v1.4.4";
const APP_TAG = /^v\d+\.\d+/;

interface GitHubRelease {
  tag_name: string;
  published_at: string;
  draft: boolean;
  prerelease: boolean;
}

/**
 * Los botones apuntan al último release de la APP, no al último release del
 * repo: GitHub elige "latest" por fecha de publicación y un release de modelos
 * (models-v1) deja los assets de la app en 404. Las URLs base quedan fijadas a
 * FALLBACK_TAG para el primer render, y la API reescribe el tag en cuanto
 * responde (patrón stale-while-revalidate con sessionStorage).
 */
function withTag(tag: string): Record<OperatingSystem, OSDownloadInfo> {
  const swap = (url: string) => url.replace(`/download/${FALLBACK_TAG}/`, `/download/${tag}/`);
  const result = {} as Record<OperatingSystem, OSDownloadInfo>;
  for (const [os, info] of Object.entries(OS_DOWNLOADS) as [OperatingSystem, OSDownloadInfo][]) {
    result[os] = {
      ...info,
      directUrl: swap(info.directUrl),
      altDownload: info.altDownload ? { ...info.altDownload, url: swap(info.altDownload.url) } : undefined,
    };
  }
  return result;
}

export function useReleaseDownloads() {
  const [downloads, setDownloads] = useState<Record<OperatingSystem, OSDownloadInfo>>(() => {
    if (typeof window === "undefined") return OS_DOWNLOADS;
    try {
      const cached = sessionStorage.getItem(CACHE_KEY) || "";
      return APP_TAG.test(cached) ? withTag(cached) : OS_DOWNLOADS;
    } catch {
      return OS_DOWNLOADS;
    }
  });
  const [latestVersion, setLatestVersion] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    try {
      return sessionStorage.getItem(CACHE_KEY) || "";
    } catch {
      return "";
    }
  });
  const [isResolved, setIsResolved] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function resolveVersion() {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=20`, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github.v3+json" },
        });

        clearTimeout(timeoutId);

        if (!res.ok) return;
        const releases: GitHubRelease[] = await res.json();
        if (!Array.isArray(releases) || releases.length === 0) return;

        const appRelease = releases
          .filter((r) => !r.draft && !r.prerelease && APP_TAG.test(r.tag_name))
          .sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at))[0];

        if (!appRelease || !isMounted) return;

        setLatestVersion(appRelease.tag_name);
        setDownloads(withTag(appRelease.tag_name));
        setIsResolved(true);
        try {
          sessionStorage.setItem(CACHE_KEY, appRelease.tag_name);
        } catch {
          // ignore
        }
      } catch {
        // Sin red / rate limit: se mantiene el tag fijo y los links siguen
        // apuntando a una versión publicada que sí existe.
      }
    }

    resolveVersion();

    return () => {
      isMounted = false;
    };
  }, []);

  return { downloads, latestVersion, isResolved };
}
