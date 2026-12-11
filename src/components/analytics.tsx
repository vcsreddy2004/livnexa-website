"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalyticsPageViews({
  measurementId,
}: {
  measurementId: string;
}) {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === null) {
      lastPath.current = pathname;
      return;
    }

    if (lastPath.current === pathname) {
      return;
    }

    lastPath.current = pathname;

    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: pathname,
        page_location: window.location.href,
        send_to: measurementId,
      });
    }
  }, [pathname, measurementId]);

  return null;
}
