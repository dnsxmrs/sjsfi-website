import SchoolUpdatesEmptyState from "@/components/SchoolUpdatesEmptyState";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
    alternates: {
        canonical: canonicalUrl("/announcements"),
    },
    title: "Announcements",
    description: "Stay updated with the latest announcements and advisories from Saint Joseph School of Fairview Inc. Important news and updates for students, parents, and staff."
};

export default function AnnouncementsPage() {
    return (
        <div className="content-page">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl mb-8">
                    Announcements
                </h1>
                <SchoolUpdatesEmptyState kind="announcements" />
            </div>
        </div>
    );
}