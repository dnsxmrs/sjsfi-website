import { getVacancies } from "../../_actions/careers";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
    alternates: {
        canonical: canonicalUrl("/careers"),
    },
    title: "Careers",
    description:
        "Explore career opportunities at Saint Joseph School of Fairview Inc. and join our dedicated team.",
};

const pageSections = [
    { id: "openings", label: "Current openings" },
    { id: "why-sjsfi", label: "Why work here" },
    { id: "application-process", label: "Application process" },
    { id: "requirements", label: "Apply & requirements" },
];

const workBenefits = [
    {
        title: "Competitive Compensation",
        description:
            "We offer competitive salaries and a comprehensive benefits package, including health insurance and performance incentives.",
    },
    {
        title: "Professional Development",
        description:
            "Access continuous learning opportunities, workshops, seminars, and educational advancement programs.",
    },
    {
        title: "Supportive Environment",
        description:
            "Join a collaborative workplace with supportive colleagues and an administration committed to your success.",
    },
    {
        title: "Meaningful Impact",
        description:
            "Shape young minds and contribute to building future leaders with strong values and character.",
    },
];

const applicationSteps = [
    {
        title: "Submit Application",
        description:
            "Send your resume, cover letter, and required documents to our HR department.",
    },
    {
        title: "Initial Screening",
        description:
            "Our HR team will review your application and contact qualified candidates.",
    },
    {
        title: "Interview Process",
        description:
            "Participate in interviews with department heads and school administrators.",
    },
];

const requiredDocuments = [
    "Updated Resume/CV",
    "Cover Letter",
    "Teaching License (for teaching positions)",
    "Letter of Recommendation (if available)",
];

export default async function Career() {
    const vacancies = await getVacancies();

    return (
        <div id="top" className="content-page !max-w-7xl">

            <div className="mb-10 border-b border-stone-200 pb-8 md:mb-12 md:pb-10">
                <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl">
                    Careers at SJSFI
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-700 md:text-xl text-justify! hyphens-auto">
                    Saint Joseph School of Fairview Inc. welcomes passionate educators
                    and dedicated professionals who share our commitment to excellence.
                    Join a supportive community that values collaboration, innovation,
                    and continuous learning while helping nurture students&apos; academic,
                    spiritual, and personal development.
                </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
                <aside className="min-w-0 self-start lg:sticky lg:top-50">
                    <nav
                        aria-label="Careers sections"
                        className="min-w-0 rounded-lg border border-stone-200 bg-stone-50 p-4 lg:bg-white"
                    >
                        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                            On this page
                        </p>
                        <ol className="min-w-0 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                            {pageSections.map((section, index) => (
                                <li key={section.id} className="shrink-0 lg:shrink">
                                    <a
                                        href={`#${section.id}`}
                                        className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-stone-700 transition-colors hover:bg-[#800000]/5 hover:text-[#800000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
                                    >
                                        <span className="text-xs tabular-nums text-stone-400">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span>{section.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </aside>

                <div className="min-w-0 [&_p]:text-justify! [&_p]:!max-w-none [&_p]:hyphens-auto [&_li]:text-justify [&_li]:hyphens-auto">
                    <div className="space-y-16 md:space-y-20">
                        <section id="openings" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Find your next opportunity
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Current job openings
                                </h2>
                            </div>
                            <p className="mb-6 text-base leading-relaxed text-stone-700">
                                Explore the available positions and find an opportunity
                                that matches your skills and career aspirations.
                            </p>

                            {vacancies.length > 0 ? (
                                <div className="grid gap-3 md:grid-cols-2">
                                    {vacancies.map((vacancy) => (
                                        <article
                                            key={vacancy.id}
                                            className="rounded-lg border border-stone-200 p-5 md:p-6"
                                        >
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <h3 className="font-semibold text-stone-900">
                                                    {vacancy.title}
                                                </h3>
                                                <span className="rounded-full bg-[#800000]/5 px-3 py-1 text-xs font-medium text-[#800000]">
                                                    {vacancy.position}
                                                </span>
                                            </div>
                                            <p className="mt-4 text-sm leading-relaxed text-stone-700">
                                                {vacancy.description}
                                            </p>
                                            <p className="mt-4 text-xs text-stone-500">
                                                Posted: {vacancy.postedDate}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-lg border border-stone-200 bg-stone-50 p-6 text-center">
                                    <p className="text-center! text-stone-700">
                                        No current job openings available. Please check back
                                        later.
                                    </p>
                                </div>
                            )}

                            <p className="mt-5 text-sm leading-relaxed text-stone-600">
                                Interested candidates can apply through the{" "}
                                <a
                                    href="https://hrms-v2-azure.vercel.app/applicant"
                                    className="font-medium text-[#800000] underline-offset-2 hover:underline"
                                >
                                    Applicants Portal
                                </a>{" "}
                                and review the{" "}
                                <a
                                    href="#requirements"
                                    className="font-medium text-[#800000] underline-offset-2 hover:underline"
                                >
                                    required documents
                                </a>
                                .
                            </p>
                        </section>

                        <section id="why-sjsfi" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Grow with our community
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Why work at SJSFI?
                                </h2>
                            </div>
                            <p className="mb-6 text-base leading-relaxed text-stone-700">
                                SJSFI offers more than a job: it is a fulfilling career
                                where you can make a lasting difference in the lives of
                                young people. We value work-life balance, professional
                                growth, and a positive impact in education.
                            </p>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {workBenefits.map((benefit, index) => (
                                    <article
                                        key={benefit.title}
                                        className="rounded-lg border border-stone-200 p-5 md:p-6"
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {benefit.title}
                                            </h3>
                                        </div>
                                        <p className="mt-3 text-sm leading-relaxed text-stone-700">
                                            {benefit.description}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section
                            id="application-process"
                            className="scroll-mt-24"
                        >
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Take the next step
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Application process
                                </h2>
                            </div>
                            <p className="mb-6 text-base leading-relaxed text-stone-700">
                                Submit your application to become part of our educational
                                mission. Qualified candidates are encouraged to apply.
                            </p>
                            <ol className="grid gap-3 md:grid-cols-3">
                                {applicationSteps.map((step, index) => (
                                    <li
                                        key={step.title}
                                        className="rounded-lg border border-stone-200 p-5 md:p-6"
                                    >
                                        <span className="flex size-9 items-center justify-center rounded-full bg-[#800000]/5 text-sm font-semibold text-[#800000]">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <h3 className="mt-4 font-semibold text-stone-900">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-stone-700">
                                            {step.description}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </section>

                        <section id="requirements" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    We look forward to hearing from you
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Apply to join our team
                                </h2>
                            </div>
                            <p className="mb-6 text-base leading-relaxed text-stone-700">
                                Send your application materials and help us continue our
                                mission of providing quality education to young Josephians.
                            </p>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <a
                                    href="https://hrms-v2-azure.vercel.app/applicant"
                                    className="flex items-start gap-3 rounded-lg border border-stone-200 p-4 text-stone-700 transition-colors hover:border-[#800000]/30 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
                                >
                                    <Globe
                                        aria-hidden="true"
                                        className="mt-0.5 size-5 shrink-0 text-[#800000]"
                                    />
                                    <span>
                                        <span className="block text-xs font-medium text-stone-500">
                                            Applicant portal
                                        </span>
                                        <span className="mt-1 block font-medium text-[#800000]">
                                            HRMS - Applicant Portal
                                        </span>
                                    </span>
                                </a>
                                <a
                                    href="mailto:sjsfi96@gmail.com"
                                    className="flex items-start gap-3 rounded-lg border border-stone-200 p-4 text-stone-700 transition-colors hover:border-[#800000]/30 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
                                >
                                    <Mail
                                        aria-hidden="true"
                                        className="mt-0.5 size-5 shrink-0 text-[#800000]"
                                    />
                                    <span>
                                        <span className="block text-xs font-medium text-stone-500">
                                            Email
                                        </span>
                                        <span className="mt-1 block font-medium text-[#800000]">
                                            sjsfi96@gmail.com
                                        </span>
                                    </span>
                                </a>
                                <div className="flex items-start gap-3 rounded-lg border border-stone-200 p-4 text-stone-700">
                                    <Phone
                                        aria-hidden="true"
                                        className="mt-0.5 size-5 shrink-0 text-[#800000]"
                                    />
                                    <span>
                                        <span className="block text-xs font-medium text-stone-500">
                                            Phone
                                        </span>
                                        <span className="mt-1 block font-medium">
                                            (02) 8-693-5661
                                        </span>
                                    </span>
                                </div>
                                <a
                                    href="https://maps.app.goo.gl/87WyMU2Db285kGNE7"
                                    className="flex items-start gap-3 rounded-lg border border-stone-200 p-4 text-stone-700 transition-colors hover:border-[#800000]/30 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
                                >
                                    <MapPin
                                        aria-hidden="true"
                                        className="mt-0.5 size-5 shrink-0 text-[#800000]"
                                    />
                                    <span>
                                        <span className="block text-xs font-medium text-stone-500">
                                            School location
                                        </span>
                                        <span className="mt-1 block leading-relaxed">
                                            Phase 8, Atherton, Quezon City, 1121 Metro Manila
                                        </span>
                                        <span className="mt-1 block text-sm font-medium text-[#800000]">
                                            Google Maps
                                        </span>
                                    </span>
                                </a>
                            </div>

                            <div className="mt-6 rounded-lg border border-stone-200 bg-stone-50 p-5 md:p-6">
                                <h3 className="font-semibold text-stone-900">
                                    Required documents
                                </h3>
                                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                    {requiredDocuments.map((document) => (
                                        <li
                                            key={document}
                                            className="flex items-start gap-3 text-sm leading-relaxed text-stone-700"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="mt-2 size-1.5 shrink-0 rounded-full bg-[#800000]"
                                            />
                                            <span>{document}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
