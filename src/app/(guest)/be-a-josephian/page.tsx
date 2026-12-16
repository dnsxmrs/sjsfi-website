import { canonicalUrl } from "@/lib/seo";

export const metadata = {
    alternates: {
        canonical: canonicalUrl("/be-a-josephian"),
    },
    title: "Be a Josephian",
    description:
        "Learn how to become a Josephian at Saint Joseph School of Fairview Inc.",
};

const pageSections = [
    { id: "age-qualifications", label: "Age qualifications" },
    { id: "admission-procedure", label: "Admission procedure" },
    { id: "documentary-requirements", label: "Documents" },
    { id: "important-policies", label: "Important policies" },
];

const ageQualifications = [
    { level: "Kinder 1", age: "4.0 years old" },
    { level: "Kinder 2", age: "5.0 years old" },
    { level: "Grade 1", age: "6.0 years old" },
];

type AdmissionStep = {
    title: string;
    description: string;
    details?: { label: string; value: string }[];
    items?: string[];
    note?: string;
};

const admissionSteps: AdmissionStep[] = [
    {
        title: "Inquiry / Initial Contact",
        description:
            "Parents or guardians should contact or visit the school's admissions office to inquire about available grade levels.",
        details: [
            { label: "Phone", value: "+639399866311 or (02) 8-693-5661" },
            { label: "Email", value: "sjsfi96@gmail.com" },
            {
                label: "In person",
                value: "Monday to Friday, 9:00 AM to 3:00 PM | Saturday, 9:00 AM to 12:00 NN",
            },
        ],
    },
    {
        title: "Information Gathering",
        description: "During the inquiry, please be prepared to provide:",
        items: [
            "Student's full name and date of birth",
            "Current or last completed grade level",
            "Any special accommodations or considerations",
            "Contact details (phone number and email address)",
        ],
    },
    {
        title: "Complete Application Forms",
        description:
            "Complete the application forms thoroughly and ensure all information is accurate. Review the form carefully before submission to the Admission Office.",
    },
    {
        title: "Submit Documentary Requirements",
        description:
            "Submit the completed application form along with the required documents to the Admission Office. All prerequisite documents must be submitted and will become part of the school's permanent records.",
        note: "Documents will not be returned once enrolled. Please present original copies for verification along with photocopies.",
    },
    {
        title: "Interview (If Required)",
        description:
            "The Admissions Office may schedule an interview with the student applicant and their parent or guardian on a case-by-case basis. This interview helps us better understand the applicant's academic background, personal interests, and readiness for our program. Interviews may be conducted in person or virtually.",
    },
];

const documentaryRequirements = [
    {
        title: "For Transferees",
        description:
            "The following should be submitted as part of the requirements for enrollment and transfer:",
        items: [
            "Certified true copy of the latest Form 138 with LRN",
            "Photocopy of PSA Birth Certificate",
            "ID Photo 4pcs 1x1 White Background",
            "Good Moral Certificate from Guidance Counselor/School Administrator",
            "Form 137",
        ],
    },
    {
        title: "For Current Learners",
        description:
            "The following should be submitted for the upcoming academic year:",
        items: [
            "ID Photo 4pcs 1x1 White Background",
            "Duly accomplished updated student profile",
        ],
    },
    {
        title: "For New Learners (Preschool Programs)",
        description:
            "The following should be submitted as part of the requirements for new learners:",
        items: [
            "Photocopy of PSA Birth Certificate",
            "ID Photo 4pcs 1x1 White Background",
            "Duly accomplished forms from Registrar's Office",
        ],
    },
    {
        title: "For Learners under Inclusive/Special Education Program",
        description:
            "The following should be submitted as part of the requirements of our Inclusive Program:",
        items: [
            "Photocopy of PSA Birth Certificate",
            "ID Photo 4pcs 1x1 White Background",
            "Duly accomplished forms from Registrar's Office",
            "Copy of the latest evaluation of the Developmental Pediatrician",
            "Copy of the latest assessment of the child's Occupational Therapist or Speech Therapist",
        ],
    },
];

type ImportantPolicy = {
    title: string;
    paragraphs: string[];
    note?: string;
    requirements?: string[];
    conclusion?: string;
};

const importantPolicies: ImportantPolicy[] = [
    {
        title: "Policy for Non-Catholic Students",
        paragraphs: [
            "Saint Joseph School of Fairview, while primarily serving the Catholic community, is a non-sectarian institution and welcomes students of all faiths. Non-Catholic applicants may be admitted, provided they agree to adhere to the school's policies and values.",
        ],
        note: "A signed agreement affirming commitment to respecting and upholding the school's policies, including participation in religious activities and moral education, is required as part of the admission process.",
    },
    {
        title: "Probationary Admission",
        paragraphs: [
            "Applicants who do not fully meet the standard admission requirements may be granted probationary admission, provided they are willing to participate in the recommended intervention program.",
        ],
        requirements: [
            "Achieve a final academic general average of at least 80.00",
            'Maintain a final conduct grade of "Good" (G) or higher',
        ],
        conclusion:
            "Upon meeting these requirements, the student will be formally admitted as a regular student.",
    },
    {
        title: "Education Service Contracting (ESC)",
        paragraphs: [
            "Saint Joseph School of Fairview is a PEAC-certified institution participating in the Education Service Contracting (ESC) program, a partnership between DepEd and the Private Education Assistance Committee (PEAC). This program aims to alleviate overcrowding in public junior high schools by allocating slots for students in certified private schools.",
            "As an ESC-participating school, we provide grantees with an education that meets or exceeds the minimum standards established by DepEd, maintaining our commitment to quality education.",
        ],
    },
];

export default function Josephian() {
    return (
        <div id="top" className="content-page !max-w-7xl">
            <div className="mb-10 border-b border-stone-200 pb-8 md:mb-12 md:pb-10">
                <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl">
                    Be a Josephian
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-700 md:text-xl text-justify! hyphens-auto">
                    Join a community of learners dedicated to academic excellence,
                    moral integrity, and service. Josephians are encouraged to grow
                    through character formation, leadership, and social responsibility
                    while becoming compassionate members of the school community.
                </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
                <aside className="min-w-0 self-start lg:sticky lg:top-50">
                    <nav
                        aria-label="Be a Josephian sections"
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
                        <section
                            id="age-qualifications"
                            className="scroll-mt-24"
                        >
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Getting started
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Age qualifications
                                </h2>
                            </div>
                            <p className="mb-6 text-base leading-relaxed text-stone-700">
                                Students must meet the following age requirements by the
                                school opening date, or no later than one month afterward:
                            </p>
                            <div className="grid gap-3 sm:grid-cols-3">
                                {ageQualifications.map((qualification, index) => (
                                    <article
                                        key={qualification.level}
                                        className="rounded-lg border border-stone-200 p-5 md:p-6"
                                    >
                                        <p className="text-xs font-semibold tabular-nums text-[#800000]">
                                            {String(index + 1).padStart(2, "0")}
                                        </p>
                                        <h3 className="mt-3 font-semibold text-stone-900">
                                            {qualification.level}
                                        </h3>
                                        <p className="mt-2 text-sm text-stone-700">
                                            {qualification.age}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section
                            id="admission-procedure"
                            className="scroll-mt-24"
                        >
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Your path to enrollment
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Admission procedure
                                </h2>
                            </div>
                            <ol className="grid gap-3 md:grid-cols-2">
                                {admissionSteps.map((step, index) => (
                                    <li
                                        key={step.title}
                                        className={`rounded-lg border border-stone-200 p-5 md:p-6 ${
                                            index === admissionSteps.length - 1
                                                ? "md:col-span-2"
                                                : ""
                                        }`}
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {step.title}
                                            </h3>
                                        </div>
                                        <p className="mt-3 text-sm leading-relaxed text-stone-700">
                                            {step.description}
                                        </p>
                                        {step.details && (
                                            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                                                {step.details.map((detail) => (
                                                    <div key={detail.label}>
                                                        <dt className="font-semibold text-stone-900">
                                                            {detail.label}
                                                        </dt>
                                                        <dd className="mt-1 leading-relaxed text-stone-700">
                                                            {detail.value}
                                                        </dd>
                                                    </div>
                                                ))}
                                            </dl>
                                        )}
                                        {step.items && (
                                            <ul className="mt-4 space-y-2">
                                                {step.items.map((item) => (
                                                    <li
                                                        key={item}
                                                        className="flex items-start gap-3 text-sm leading-relaxed text-stone-700"
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            className="mt-2 size-1.5 shrink-0 rounded-full bg-[#800000]"
                                                        />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                        {step.note && (
                                            <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm leading-relaxed text-stone-700">
                                                <span className="font-semibold">Note: </span>
                                                {step.note}
                                            </p>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </section>

                        <section
                            id="documentary-requirements"
                            className="scroll-mt-24"
                        >
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Prepare your documents
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Documentary requirements
                                </h2>
                            </div>
                            <div className="grid gap-3 md:grid-cols-2">
                                {documentaryRequirements.map((group, index) => (
                                    <article
                                        key={group.title}
                                        className="rounded-lg border border-stone-200 p-5 md:p-6"
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {group.title}
                                            </h3>
                                        </div>
                                        <p className="mt-3 text-sm leading-relaxed text-stone-700">
                                            {group.description}
                                        </p>
                                        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-stone-700 marker:font-semibold marker:text-[#800000]">
                                            {group.items.map((item) => (
                                                <li key={item} className="pl-1">
                                                    {item}
                                                </li>
                                            ))}
                                        </ol>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section
                            id="important-policies"
                            className="scroll-mt-24"
                        >
                            <div className="mb-7">
                                <p className="mb-2 text-sm font-medium text-stone-500">
                                    Guidance for applicants
                                </p>
                                <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">
                                    Important policies
                                </h2>
                            </div>
                            <div className="grid gap-3 md:grid-cols-2">
                                {importantPolicies.map((policy, index) => (
                                    <article
                                        key={policy.title}
                                        className={`rounded-lg border border-stone-200 p-5 md:p-6 ${
                                            index === importantPolicies.length - 1
                                                ? "md:col-span-2"
                                                : ""
                                        }`}
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-xs font-semibold tabular-nums text-[#800000]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="font-semibold text-stone-900">
                                                {policy.title}
                                            </h3>
                                        </div>
                                        <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone-700">
                                            {policy.paragraphs.map((paragraph) => (
                                                <p key={paragraph}>{paragraph}</p>
                                            ))}
                                        </div>
                                        {policy.note && (
                                            <p className="mt-4 rounded-md border border-stone-200 bg-stone-50 p-3 text-sm leading-relaxed text-stone-700">
                                                <span className="font-semibold">Note: </span>
                                                {policy.note}
                                            </p>
                                        )}
                                        {policy.requirements && (
                                            <>
                                                <p className="mt-4 text-sm font-semibold text-stone-900">
                                                    Requirements for probationary students:
                                                </p>
                                                <ul className="mt-3 space-y-2">
                                                    {policy.requirements.map((requirement) => (
                                                        <li
                                                            key={requirement}
                                                            className="flex items-start gap-3 text-sm leading-relaxed text-stone-700"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                className="mt-2 size-1.5 shrink-0 rounded-full bg-[#800000]"
                                                            />
                                                            <span>{requirement}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                                <p className="mt-3 text-sm leading-relaxed text-stone-700">
                                                    {policy.conclusion}
                                                </p>
                                            </>
                                        )}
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
