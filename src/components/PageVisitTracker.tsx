"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackPageVisit } from "@/app/_actions/trackPageVisit";
import { pageNameByPath } from "@/lib/pageVisits";

export default function PageVisitTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    const pageName = pageNameByPath[pathname];

    if (!pageName || lastTrackedPath.current === pathname) {
      return;
    }

    lastTrackedPath.current = pathname;
    void trackPageVisit(pageName).catch((error: unknown) => {
      console.error("Page visit tracking failed:", error);
    });
  }, [pathname]);

  return null;
}
