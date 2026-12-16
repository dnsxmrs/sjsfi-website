import Link from "next/link";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
    alternates: {
        canonical: canonicalUrl("/privacy-policy"),
    },
    title: "Privacy Policy",
    description: "How the SJSFI public website handles visitor information and privacy.",
};

const updatedAt = "2026-12-16";

export default function PrivacyPolicyPage() {
    return (
        <div className="content-page content-page--prose">
            <div className="content-page__sections">
                <section className="space-y-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#800000]">Legal</p>
                    <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl">Privacy Policy</h1>
                    <p className="text-black font-normal text-base md:text-lg">
                        This policy explains what information is handled by the public Saint Joseph School of Fairview Inc. (SJSFI)
                        website, why it is used, and how to ask about it. It applies to this website, not to separate school,
                        student, learning, or employment systems.
                    </p>
                    <p className="text-black font-normal text-sm md:text-base">
                        Last updated: <time dateTime={updatedAt}>December 16, 2026</time>
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Who is responsible</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Saint Joseph School of Fairview Inc. is responsible for information processed through this public website.
                        For privacy questions or requests, contact the school at{" "}
                        <a className="underline underline-offset-2" href="mailto:sjsfi96@gmail.com">sjsfi96@gmail.com</a> or
                        (02) 8-693-5661.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Information handled on this website</h2>
                    <ul className="ml-6 list-disc space-y-2 text-black font-normal text-base md:text-lg">
                        <li>
                            <strong>Aggregated page visits:</strong> In production, the site records a page label, date, and
                            total visit count. This counter does not store a visitor name, account, or individual visitor ID.
                        </li>
                        <li>
                            <strong>Performance measurements:</strong> Vercel Speed Insights processes website performance
                            information, such as route and device context, to report how pages perform.
                        </li>
                        <li>
                            <strong>Messages sent directly to the school:</strong> If you contact SJSFI by email or telephone,
                            the school receives the contact details and message you choose to provide.
                        </li>
                        <li>
                            <strong>Previous chatbot messages:</strong> The website chatbot is currently disabled. While it was
                            available, the site stored submitted messages, generated replies, a matched knowledge-base record
                            and a confidence score, with a creation date. Earlier records may still exist in the database.
                        </li>
                    </ul>
                    <p className="text-black font-normal text-base md:text-lg">
                        The public website has no sign-in, admissions, payment, or contact form. It does not collect student
                        academic, health, or employment records through a form. A free-text message sent to the former chatbot
                        could nevertheless have contained information entered by the user.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">How information is used</h2>
                    <ul className="ml-6 list-disc space-y-2 text-black font-normal text-base md:text-lg">
                        <li>To operate, maintain, and protect the website.</li>
                        <li>To understand aggregate page traffic and website performance.</li>
                        <li>To respond when someone contacts the school.</li>
                        <li>Historically, to provide an answer through the chatbot and assess its knowledge-base match.</li>
                    </ul>
                    <p className="text-black font-normal text-base md:text-lg">
                        The website does not use visitor information for targeted advertising or sell it.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Service providers and external links</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Website hosting and performance monitoring are provided through Vercel. The site also embeds a YouTube
                        video; loading or playing it may send technical information to YouTube. When the chatbot was enabled,
                        its messages were sent to Google Gemini to create embeddings and generate answers. The database service
                        configured for the site stores the visit totals and previous chatbot records.
                    </p>
                    <ul className="ml-6 list-disc space-y-2 text-black font-normal text-base md:text-lg">
                        <li><a className="underline underline-offset-2" href="https://vercel.com/legal/privacy-policy">Vercel Privacy Policy</a> and <a className="underline underline-offset-2" href="https://vercel.com/docs/speed-insights">Speed Insights documentation</a></li>
                        <li><a className="underline underline-offset-2" href="https://policies.google.com/privacy">Google Privacy Policy</a> and <a className="underline underline-offset-2" href="https://ai.google.dev/gemini-api/terms">Gemini API terms</a></li>
                        <li><a className="underline underline-offset-2" href="https://policies.google.com/privacy">YouTube and Google privacy information</a></li>
                    </ul>
                    <p className="text-black font-normal text-base md:text-lg">
                        The site links to separate Student Information System, Learning Management System, and Human Resources
                        portals. Those systems are outside this website&apos;s code and may have different collection practices.
                        Review the applicable notice before entering information there. Provider processing and storage may take
                        place outside the Philippines, depending on the service and its configuration.
                    </p>
                    <p className="text-black font-normal text-base md:text-lg">
                        See the{" "}
                        <Link className="underline underline-offset-2" href="/data-privacy">Data Privacy Notice</Link>{" "}
                        for rights and request instructions.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Cookies and browser storage</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        The website does not use advertising or preference cookies. Vercel Speed Insights and the embedded
                        YouTube player are third-party services and may process technical or usage information under their own
                        terms and privacy notices. You can manage cookies through your browser settings.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Retention and security</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        The current website code does not automatically delete page-visit totals or previously stored chatbot
                        records. They remain in the configured database until an authorized administrator removes them or the
                        database is decommissioned. Vercel, YouTube, Google, and email providers apply their own retention
                        practices to information they process. The applicable Google Gemini data terms depend on the service
                        and billing configuration used when the chatbot was active.
                    </p>
                    <p className="text-black font-normal text-base md:text-lg">
                        SJSFI should retain information only for as long as needed for its stated purpose or as required by law,
                        and apply safeguards appropriate to the information. No online service can guarantee absolute security.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Children and sensitive information</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Do not send student names, contact details, school records, health information, IDs, passwords, or other
                        sensitive or confidential information through a chatbot or an external portal unless its notice and
                        instructions specifically require it. The chatbot is disabled while SJSFI reviews an appropriate service
                        for its school audience. For student-specific questions, a parent or guardian can contact the school
                        directly.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Changes to this policy</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        SJSFI may update this policy when website features or data practices change. The date at the top shows
                        when it was last updated. Material changes should be communicated through appropriate school channels.
                    </p>
                </section>
            </div>
        </div>
    );
}
