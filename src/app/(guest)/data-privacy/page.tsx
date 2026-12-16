import Link from "next/link";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
    alternates: {
        canonical: canonicalUrl("/data-privacy"),
    },
    title: "Data Privacy Notice",
    description: "A website-specific data privacy notice for SJSFI under the Philippine Data Privacy Act.",
};

const updatedAt = "2026-12-16";

export default function DataPrivacyPage() {
    return (
        <div className="content-page content-page--prose">
            <div className="content-page__sections">
                <section className="space-y-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#800000]">Legal</p>
                    <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl">Data Privacy Notice</h1>
                    <p className="text-black font-normal text-base md:text-lg">
                        This notice describes personal data processing on the public Saint Joseph School of Fairview Inc. (SJSFI)
                        website under Republic Act No. 10173, the Data Privacy Act of 2012, and its Implementing Rules and
                        Regulations. It is limited to this website; separate school and portal services may require separate
                        notices. Read the{" "}
                        <a className="underline underline-offset-2" href="https://privacy.gov.ph/data-privacy-act/">
                            Data Privacy Act
                        </a>{" "}
                        on the National Privacy Commission website.
                    </p>
                    <p className="text-black font-normal text-sm md:text-base">
                        Effective date: <time dateTime={updatedAt}>December 16, 2026</time>
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Personal Information Controller</h2>
                    <div className="space-y-2 text-black font-normal text-base md:text-lg">
                        <p><strong>Organization:</strong> Saint Joseph School of Fairview Inc.</p>
                        <p><strong>Address:</strong> Phase 8, Atherton, Quezon City, 1121 Metro Manila</p>
                        <p><strong>Telephone:</strong> (02) 8-693-5661</p>
                        <p><strong>Email:</strong> <a className="underline underline-offset-2" href="mailto:sjsfi96@gmail.com">sjsfi96@gmail.com</a></p>
                    </div>
                    <p className="text-black font-normal text-base md:text-lg">
                        For a privacy request, email the school with the subject &ldquo;Data Privacy Request&rdquo; or call and
                        ask to be referred to the person responsible for privacy matters.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Data processed on this website</h2>
                    <ul className="ml-6 list-disc space-y-2 text-black font-normal text-base md:text-lg">
                        <li>
                            <strong>Visit totals:</strong> page label, date, and aggregate count. The website database does not
                            attach a visitor name or account to these totals.
                        </li>
                        <li>
                            <strong>Performance information:</strong> Vercel Speed Insights may process page route, performance,
                            and device or technical context.
                        </li>
                        <li>
                            <strong>Direct inquiries:</strong> information included in emails or calls that a person chooses to
                            send to the school.
                        </li>
                        <li>
                            <strong>Historical chatbot records:</strong> messages, generated replies, matched knowledge-base
                            record, confidence score, and creation date. The chatbot is now disabled; earlier database records
                            may remain.
                        </li>
                        <li>
                            <strong>Service-provider logs:</strong> the hosting and external services may process IP address,
                            request, device, or diagnostic data as part of delivering or securing their services.
                        </li>
                    </ul>
                    <p className="text-black font-normal text-base md:text-lg">
                        The public website has no sign-in, enrollment, payment, student-record, or employment form. Links to the
                        Student Information System, Learning Management System, and Human Resources portal lead to separate
                        systems. This notice does not describe the data those systems collect.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Purposes and lawful processing</h2>
                    <ul className="ml-6 list-disc space-y-2 text-black font-normal text-base md:text-lg">
                        <li>Operate, maintain, and protect the website and its services.</li>
                        <li>Measure aggregate page visits and website performance.</li>
                        <li>Respond to inquiries sent directly to the school.</li>
                        <li>Previously, provide chatbot answers when a visitor chose to use that feature.</li>
                    </ul>
                    <p className="text-black font-normal text-base md:text-lg">
                        SJSFI must rely on the lawful basis applicable to each specific purpose under Sections 12 and 13 of the
                        Data Privacy Act. This notice does not treat consent as the basis for every activity or authorize
                        collection of sensitive personal information. Where consent is the applicable basis, it should be
                        obtained for that specific purpose and may be withdrawn subject to legal limitations.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Recipients and transfers</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Data may be processed by Vercel for hosting and performance monitoring, by the database provider
                        configured for the website, and by email providers when a person contacts the school. Before the
                        chatbot was disabled, its messages were also sent to the Google Gemini API for embedding and response
                        generation. The site embeds YouTube content, which can make a direct request to YouTube from a visitor&apos;s
                        browser.
                    </p>
                    <p className="text-black font-normal text-base md:text-lg">
                        See the{" "}
                        <a className="underline underline-offset-2" href="https://vercel.com/legal/privacy-policy">Vercel Privacy Policy</a>,{" "}
                        <a className="underline underline-offset-2" href="https://policies.google.com/privacy">Google Privacy Policy</a>, and{" "}
                        <a className="underline underline-offset-2" href="https://ai.google.dev/gemini-api/terms">Gemini API terms</a>.
                        The terms applicable to historical chatbot requests depend on the API service and billing configuration used at that time.
                    </p>
                    <p className="text-black font-normal text-base md:text-lg">
                        These providers may process information outside the Philippines. The specific database provider,
                        hosting region, applicable provider terms, and transfer safeguards depend on SJSFI&apos;s deployment
                        configuration and service agreements.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Retention and safeguards</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        The current website code has no automatic deletion schedule for visit totals or historical chatbot
                        records. Those records remain in the configured database until an authorized administrator removes
                        them or the database is decommissioned. Providers maintain their own logs under their terms and
                        retention settings. SJSFI should set and apply retention periods appropriate to each purpose.
                    </p>
                    <p className="text-black font-normal text-base md:text-lg">
                        SJSFI is responsible for applying appropriate organizational, physical, and technical safeguards to
                        personal data under its control. No system can be guaranteed completely secure.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Your rights</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Subject to the Data Privacy Act and other applicable laws, data subjects may exercise rights including:
                    </p>
                    <ul className="ml-6 list-disc space-y-2 text-black font-normal text-base md:text-lg">
                        <li>Be informed about processing and access personal data held about them.</li>
                        <li>Object to processing, or withdraw consent when consent is the applicable basis.</li>
                        <li>Request correction, erasure, or blocking where permitted by law.</li>
                        <li>Request data portability where the statutory conditions apply.</li>
                        <li>Seek damages or lodge a complaint with the National Privacy Commission where applicable.</li>
                    </ul>
                    <p className="text-black font-normal text-base md:text-lg">
                        To make a request, contact SJSFI using the details above and provide enough information to help locate
                        the relevant record. Do not include passwords, government ID numbers, or sensitive details in an initial
                        email. You may also contact the{" "}
                        <a className="underline underline-offset-2" href="https://privacy.gov.ph/">National Privacy Commission</a>.
                    </p>
                    <p className="text-black font-normal text-base md:text-lg">
                        Read the{" "}
                        <Link className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</Link>{" "}
                        for a plain-language explanation of this website&apos;s data practices.
                    </p>
                </section>
            </div>
        </div>
    );
}
