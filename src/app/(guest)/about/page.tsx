export const metadata = {
    title: "About SJSFI",
    description: "Learn about Saint Joseph School of Fairview, its history, mission, vision, and Josephian values.",
};

const pageSections = [
    { id: "our-story", label: "Our story" },
    { id: "mission-and-vision", label: "Mission & Vision" },
    { id: "philosophy", label: "Our philosophy" },
    { id: "core-values", label: "Core values" },
    { id: "recognitions", label: "Recognitions" },
];

const storyMilestones = [
    {
        year: "1996",
        title: "A preschool learning center",
        description:
            "Saint Joseph School of Fairview, Inc. began with 39 preschoolers and a commitment to meeting the educational needs of young children in Quezon City. The school quickly gained recognition and appreciation from the local community.",
    },
    {
        year: "1997",
        title: "Elementary education begins",
        description:
            "SJSFI expanded its offerings to include Elementary Education, furthering its commitment to holistic learning. The Board of Trustees, school administration, faculty, and staff supported the school’s continued growth.",
    },
    {
        year: "2002",
        title: "A new home in North Fairview",
        description:
            "In June, the school moved to a larger and improved location at Atherton St. Phase 8, North Fairview, Quezon City. It continued to grow as an institution recognized by the Department of Education.",
    },
    {
        year: "Today",
        title: "Learning for every stage",
        description:
            "SJSFI provides Preschool, Elementary, Junior and Senior High School, and Inclusive Education, serving learners and the wider community.",
    },
];

const philosophyPrinciples = [
    {
        title: "Holistic education",
        description:
            "We recognize every student as an individual with distinct talents, interests, and potential. Our curriculum and co-curricular activities support academic, emotional, social, physical, and creative growth, alongside personal and social responsibility.",
    },
    {
        title: "Student-centered learning",
        description:
            "Students learn best when actively engaged. We encourage curiosity, critical thinking, and problem-solving, with educators guiding students to take ownership of their education.",
    },
    {
        title: "Inclusivity and diversity",
        description:
            "We celebrate diversity and foster a community where students of all backgrounds, cultures, and abilities feel valued and respected. We prepare students to thrive in an interconnected, multicultural world.",
    },
    {
        title: "Excellence in teaching",
        description:
            "Our educators pursue strong teaching practices and professional growth. They build supportive relationships with students and guide their academic and personal development.",
    },
    {
        title: "Community engagement",
        description:
            "We work with parents, caregivers, and the broader community. Partnerships between home and school support students’ success and well-being.",
    },
    {
        title: "Lifelong learning",
        description:
            "We nurture a love of learning and a growth mindset, helping students embrace new challenges, adapt, innovate, and contribute to society throughout their lives.",
    },
    {
        title: "Character development",
        description:
            "Alongside academic achievement, we cultivate integrity, empathy, resilience, and responsibility toward others and the environment.",
    },
];

const coreValues = [
    {
        name: "Excellence",
        verse: "“Whatever you do, work at it with all your heart.” — Colossians 3:23",
        description:
            "We promote excellence in both academic and non-academic endeavors to ensure optimal outcomes.",
    },
    {
        name: "Integrity",
        verse: "“Dear children, let us not love with words or speech but with actions and in truth.” — 1 John 3:18",
        description:
            "We believe integrity is the highest level of honesty. Josephians take responsibility for their actions and strive to do the right thing.",
    },
    {
        name: "Dignity",
        verse: "“So God created mankind in his own image, in the image of God he created them.” — Genesis 1:27",
        description:
            "We uphold the dignity of every person across our differences, encouraging diversity, mutual respect, fair treatment, and a safe environment.",
    },
    {
        name: "Compassion",
        verse: "“Since God chose you to be the holy people he loves, you must clothe yourselves with tenderhearted mercy, kindness, humility, gentleness, and patience.” — Colossians 3:12",
        description:
            "Josephians learn to extend compassion beyond themselves and serve the community. Social awareness helps us recognize adversity and take action to alleviate it.",
    },
    {
        name: "Person for others",
        verse: "“Act with justice, love with kindness and walk humbly with your God.” — Micah 6:8",
        description:
            "Service is a cornerstone of our instructional approach. Josephians are nurtured to embrace inclusion and diversity, serving out of love and a desire for the greater good.",
    },
];

export default function About() {
    return (
        <div id="top" className="content-page !max-w-7xl">
            <div className="mb-10 border-b border-stone-200 pb-8 md:mb-12 md:pb-10">
                <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl">
                    About SJSFI
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700 md:text-xl">
                    A school shaped by faith, learning, and a commitment to the growth of
                    every learner.
                </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
                <aside className="self-start lg:sticky lg:top-50">
                    <nav
                        aria-label="About SJSFI sections"
                        className="rounded-lg border border-stone-200 bg-stone-50 p-4 lg:bg-white"
                    >
                        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                            On this page
                        </p>
                        <ol className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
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

                <main className="min-w-0 [&_p]:text-justify! [&_p]:!max-w-none [&_li]:text-justify">
                    <div className="space-y-16 md:space-y-20">
                        <section id="our-story" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Growing with our community
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Our story
                                </h2>
                            </div>

                            <ol className="space-y-0">
                                {storyMilestones.map((milestone, index) => (
                                    <li
                                        key={milestone.year}
                                        className={`relative grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 pb-8 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-6 ${
                                            index < storyMilestones.length - 1
                                                ? "before:absolute before:left-[2.05rem] before:top-3 before:h-full before:w-px before:bg-stone-200 sm:before:left-[2.55rem]"
                                                : ""
                                        }`}
                                    >
                                        <span className="relative z-10 flex h-10 items-center justify-center rounded-full border border-[#800000]/20 bg-white text-xs font-semibold text-[#800000]">
                                            {milestone.year}
                                        </span>
                                        <div className="pt-1">
                                            <h3 className="font-semibold text-stone-900">
                                                {milestone.title}
                                            </h3>
                                            <p className="mt-2 text-base leading-relaxed text-stone-700">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                            <p className="mt-1 text-base leading-relaxed text-stone-700">
                                Through the years, dedicated teachers from reputable
                                universities have brought child development studies and
                                child-centered approaches into SJSFI’s educational programs.
                            </p>
                        </section>

                        <section id="mission-and-vision" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    What guides us
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Mission &amp; Vision
                                </h2>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                <article className="rounded-lg border border-stone-200 border-t-4 border-t-[#800000] p-5 md:p-6">
                                    <h3 className="text-lg font-semibold text-[#800000]">
                                        Our Mission
                                    </h3>
                                    <p className="mt-4 text-base leading-relaxed text-stone-700">
                                        To develop every learner to become productive citizens of
                                        the society, principled leaders and lifelong learners by
                                        providing a suitable instructional environment and
                                        student-centered programs that are shaped by our core
                                        values and empowered for the future.
                                    </p>
                                </article>
                                <article className="rounded-lg border border-stone-200 border-t-4 border-t-[#ffd700] p-5 md:p-6">
                                    <h3 className="text-lg font-semibold text-[#800000]">
                                        Our Vision
                                    </h3>
                                    <p className="mt-4 text-base leading-relaxed text-stone-700">
                                        Saint Joseph School of Fairview Inc. strives to produce
                                        principled and globally competitive individuals, who are
                                        shaped in faith and values, directed to preserve integrity,
                                        human dignity, and the environment.
                                    </p>
                                </article>
                            </div>
                        </section>

                        <section id="philosophy" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    How we approach learning
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Philosophy of Josephian Education
                                </h2>
                            </div>
                            <div>
                                {/* <h3 className="text-lg font-semibold text-stone-900 md:text-xl">
                                    Nurturing excellence and fostering lifelong learners
                                </h3> */}
                                {/* add mt-3 below when adding header*/}
                                <p className="text-base leading-relaxed text-stone-700">
                                    At SJSFI, we believe education is a transformative journey
                                    that empowers students to reach their potential and make a
                                    positive impact. We work to create a dynamic, inclusive, and
                                    supportive environment that nurtures excellence, cultivates
                                    critical thinking, and encourages a passion for lifelong
                                    learning.
                                </p>
                            </div>
                            <ol className="mt-7 grid gap-3 md:grid-cols-2">
                                {philosophyPrinciples.map((principle, index) => (
                                    <li
                                        key={principle.title}
                                        className="rounded-lg border border-stone-200 p-5"
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {principle.title}
                                            </h3>
                                        </div>
                                        <p className="mt-3 text-sm leading-relaxed text-stone-700">
                                            {principle.description}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                            <p className="mt-6 text-base leading-relaxed text-stone-700">
                                We are dedicated to providing a nurturing, stimulating, and
                                safe environment where students can flourish academically,
                                emotionally, and socially—and meet life’s challenges and
                                opportunities with confidence and compassion.
                            </p>
                        </section>

                        <section id="core-values" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    The values we live by
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Josephian core values
                                </h2>
                            </div>
                            <div className="grid gap-3 md:grid-cols-2">
                                {coreValues.map((value, index) => (
                                    <article
                                        key={value.name}
                                        className={`rounded-lg border border-stone-200 p-5 ${
                                            index === coreValues.length - 1 ? "md:col-span-2" : ""
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#800000]/5 text-xs font-semibold text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold uppercase tracking-wide text-stone-900">
                                                {value.name}
                                            </h3>
                                        </div>
                                        <blockquote className="mt-4 text-sm italic leading-relaxed text-stone-600">
                                            {value.verse}
                                        </blockquote>
                                        <p className="mt-3 text-base leading-relaxed text-stone-700">
                                            {value.description}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section id="recognitions" className="scroll-mt-24">
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Our school community
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    School recognitions &amp; affiliations
                                </h2>
                            </div>
                            <div className="divide-y divide-stone-200 border-y border-stone-200">
                                <div className="py-5">
                                    <h3 className="font-semibold text-stone-900">
                                        Department of Education
                                    </h3>
                                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700 md:text-base">
                                        <li>
                                            Government Recognition No. P-059, S. — Complete
                                            Kindergarten Course
                                        </li>
                                        <li>
                                            Government Recognition No. E-025, S. 2004 — Complete
                                            Elementary Course
                                        </li>
                                        <li>
                                            Government Recognition No. S-032, S. 2010 — Complete
                                            Secondary Course
                                        </li>
                                        <li>DepEd School ID No. 482617</li>
                                    </ul>
                                </div>
                                <div className="py-5">
                                    <h3 className="font-semibold text-stone-900">
                                        Private Education Assistance Committee (PEAC)
                                    </h3>
                                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700 md:text-base">
                                        <li>Certified Status — ESC ID No. 1404094</li>
                                        <li>
                                            Overall and Final ReCertification Rating of 3 (evidence
                                            of compliance with standard is presented)
                                        </li>
                                        <li>Awarded August 2023 in Makati City, NCR</li>
                                    </ul>
                                </div>
                                <div className="py-5">
                                    <h3 className="font-semibold text-stone-900">
                                        Membership organizations
                                    </h3>
                                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700 md:text-base">
                                        <li>Inter School Academic and Athletic League (ISAAL)</li>
                                        <li>
                                            Inter School Basketball and Volleyball League (ISBVL)
                                        </li>
                                        <li>
                                            Association of Private Schools Administrators Inc.
                                            (APSA)
                                        </li>
                                        <li>
                                            National Alliance of Private Schools Philippines Inc.
                                            (NAPSPhil)
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>
                </main>
            </div>
        </div>
    );
}
