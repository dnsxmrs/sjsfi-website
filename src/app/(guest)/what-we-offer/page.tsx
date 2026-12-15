import { canonicalUrl } from "@/lib/seo";

export const metadata = {
    alternates: {
        canonical: canonicalUrl("/what-we-offer"),
    },
    title: "What We Offer",
    description:
        "Explore SJSFI's preschool, elementary, junior high, and inclusive education programs.",
};

const pageSections = [
    { id: "programs", label: "Programs" },
    { id: "academic-framework", label: "Academic framework" },
    { id: "academic-programs", label: "Academic programs" },
];

const programs = [
    { title: "Preschool", grades: ["Kinder 1", "Kinder 2"] },
    { title: "Primary", grades: ["Grade 1", "Grade 2", "Grade 3"] },
    {
        title: "Intermediate",
        grades: ["Grade 4", "Grade 5", "Grade 6"],
    },
    {
        title: "Junior High School",
        grades: ["Grade 7", "Grade 8", "Grade 9", "Grade 10"],
    },
    {
        title: "Inclusive Education",
        grades: ["Individualized Special Programs"],
    },
];

const frameworkComponents = [
    {
        title: "Learner-focused instruction",
        points: [
            "Student-centered learning that supports active engagement and meaningful outcomes.",
            "Collaborative learning that builds teamwork and interpersonal skills.",
        ],
    },
    {
        title: "Integrated skill development",
        points: [
            "Reading and writing are embedded across subjects to strengthen literacy.",
            "Academic subjects connect with life skills and real-world concepts.",
        ],
    },
    {
        title: "Community engagement",
        points: [
            "Interactions with the local community build practical understanding.",
            "Learners are encouraged to contribute positively to society.",
        ],
    },
    {
        title: "Inclusive learning environment",
        points: [
            "Tailored programs support the specific needs of diverse learners.",
            "Every student is supported to thrive and reach their potential.",
        ],
    },
];

const academicPrograms = [
    {
        title: "Preschool",
        subjects: [
            "Numeracy",
            "Reading and Literacy",
            "Natural Science",
            "Music and Movement",
            "Arts and Crafts",
            "Values Formation",
        ],
    },
    {
        title: "Primary (Grades 1-3)",
        subjects: [
            "Mathematics",
            "Reading and Literacy",
            "Language and Grammar",
            "Makabansa",
            "Science",
            "Good Moral and Right Conduct",
        ],
    },
    {
        title: "Intermediate (Grades 4-6)",
        subjects: [
            "Mathematics",
            "English",
            "Filipino",
            "Araling Panlipunan",
            "Science",
            "Good Moral and Right Conduct",
            "HELE",
            "Computer",
            "Music and Arts",
            "Physical Education and Health",
        ],
    },
    {
        title: "Junior High School (Grades 7-10)",
        subjects: [
            "Mathematics",
            "English",
            "Filipino",
            "Araling Panlipunan",
            "Science",
            "Values Education",
            "TLE",
            "Computer",
            "Music and Arts",
            "Physical Education and Health",
        ],
    },
];

export default function WhatWeOfferPage() {
    return (
        <div id="top" className="content-page !max-w-7xl">
            <div className="mb-10 border-b border-stone-200 pb-8 md:mb-12 md:pb-10">
                <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl">
                    What We Offer
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-700 md:text-xl text-justify! hyphens-auto">
                    Recognized by the Department of Education for our Elementary and
                    Secondary Courses, SJSFI supports learners from preschool through
                    junior high school with a strong academic foundation, Josephian
                    values, and inclusive learning opportunities.
                </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
                <aside className="min-w-0 self-start lg:sticky lg:top-50">
                    <nav
                        aria-label="What We Offer sections"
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
                        <section id="programs" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Learning at every stage
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Our programs
                                </h2>
                            </div>
                            <p className="mb-6 text-base leading-relaxed text-stone-700">
                                Our programs provide a connected learning journey from
                                preschool to junior high school, with individualized
                                programs available through Inclusive Education.
                            </p>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {programs.map((program, index) => (
                                    <article
                                        key={program.title}
                                        className={`rounded-lg border border-stone-200 p-5 md:p-6 ${
                                            index === programs.length - 1
                                                ? "sm:col-span-2"
                                                : ""
                                        }`}
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {program.title}
                                            </h3>
                                        </div>
                                        <ul className="mt-4 flex flex-wrap gap-2">
                                            {program.grades.map((grade) => (
                                                <li
                                                    key={grade}
                                                    className="rounded-full bg-stone-50 px-3 py-1 text-sm text-stone-700"
                                                >
                                                    {grade}
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section
                            id="academic-framework"
                            className="scroll-mt-24"
                        >
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    How we approach learning
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Academic framework
                                </h2>
                            </div>
                            <div className="space-y-4 text-base leading-relaxed text-stone-700">
                                <p>
                                    Our curriculum supports the comprehensive growth of
                                    learners by combining academic excellence with
                                    Josephian values. It balances scholastic and
                                    non-scholastic learning, knowledge acquisition, and
                                    character development.
                                </p>
                                <p>
                                    Traditional teaching approaches build a strong
                                    foundation in essential skills and knowledge.
                                    Progressive approaches foster creativity, critical
                                    thinking, and a lasting passion for learning.
                                </p>
                            </div>
                            <div className="mt-7 grid gap-3 md:grid-cols-2">
                                {frameworkComponents.map((component, index) => (
                                    <article
                                        key={component.title}
                                        className="rounded-lg border border-stone-200 p-5 md:p-6"
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {component.title}
                                            </h3>
                                        </div>
                                        <ul className="mt-4 space-y-3">
                                            {component.points.map((point) => (
                                                <li
                                                    key={point}
                                                    className="flex items-start gap-3 text-sm leading-relaxed text-stone-700"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[#800000]"
                                                    />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section id="academic-programs" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    What learners explore
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Academic programs
                                </h2>
                            </div>
                            <p className="mb-6 text-base leading-relaxed text-stone-700">
                                Across each level, the curriculum balances academic
                                learning with skills and values that support students&apos;
                                development.
                            </p>
                            <div className="grid gap-3 md:grid-cols-2">
                                {academicPrograms.map((program, index) => (
                                    <article
                                        key={program.title}
                                        className="rounded-lg border border-stone-200 p-5 md:p-6"
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {program.title}
                                            </h3>
                                        </div>
                                        <ul className="mt-4 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                                            {program.subjects.map((subject) => (
                                                <li
                                                    key={subject}
                                                    className="flex items-start gap-3 text-sm leading-relaxed text-stone-700"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[#800000]"
                                                    />
                                                    <span>{subject}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
