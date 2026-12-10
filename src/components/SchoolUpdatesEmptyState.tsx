import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

type SchoolUpdatesEmptyStateProps = {
  kind: "announcements" | "news";
  showPageLink?: boolean;
};

const updateLabels = {
  announcements: {
    title: "No recent announcements",
    description: "For the latest school advisories, visit SJSFI’s official Facebook page.",
    href: "/announcements",
    linkLabel: "View all announcements",
  },
  news: {
    title: "No recent school news",
    description: "For the latest school stories, visit SJSFI’s official Facebook page.",
    href: "/news",
    linkLabel: "View all school news",
  },
};

export default function SchoolUpdatesEmptyState({
  kind,
  showPageLink = false,
}: SchoolUpdatesEmptyStateProps) {
  const update = updateLabels[kind];

  return (
    <section
      aria-labelledby={`${kind}-empty-title`}
      className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#800000]/15 bg-[#fffdf8] p-6 sm:p-8"
    >
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#800000] text-[#ffd700]"
        >
          <CalendarDays size={23} strokeWidth={1.8} />
        </div>
        <div className="min-w-0">
          <h2
            id={`${kind}-empty-title`}
            className="text-xl font-semibold text-[#800000] sm:text-2xl"
          >
            {update.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#514a47] sm:text-base">
            {update.description}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#800000]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="https://www.facebook.com/sjsfi96/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#800000] underline decoration-[#800000]/30 underline-offset-4 hover:decoration-[#800000] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
        >
          Visit official Facebook page
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
        {showPageLink ? (
          <Link
            href={update.href}
            className="inline-flex min-h-11 items-center font-medium text-[#514a47] underline underline-offset-4 hover:text-[#800000] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
          >
            {update.linkLabel}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
