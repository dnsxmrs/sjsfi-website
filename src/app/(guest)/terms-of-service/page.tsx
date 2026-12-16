import Link from "next/link";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
    alternates: {
        canonical: canonicalUrl("/terms-of-service"),
    },
    title: "Terms of Service",
    description: "Terms for using the public Saint Joseph School of Fairview Inc. website.",
};

const updatedAt = "2026-12-16";

export default function TermsOfServicePage() {
    return (
        <div className="content-page content-page--prose">
            <div className="content-page__sections">
                <section className="space-y-4">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#800000]">Legal</p>
                    <h1 className="text-[#800000] font-semibold text-3xl md:text-4xl">Terms of Service</h1>
                    <p className="text-black font-normal text-base md:text-lg">
                        These terms apply to your use of the public Saint Joseph School of Fairview Inc. (SJSFI) website. They
                        do not replace separate enrollment, employment, student-portal, or learning-platform terms.
                    </p>
                    <p className="text-black font-normal text-sm md:text-base">
                        Last updated: <time dateTime={updatedAt}>December 16, 2026</time>
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Using this website</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        You may use the website for lawful, personal, and informational purposes. Do not attempt to gain
                        unauthorized access, disrupt the website, interfere with its security, submit malicious content, or
                        misuse its services.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Information on the site</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Website content is provided for general information and may change or contain errors. It is not an
                        offer of admission, enrollment, employment, or a guarantee that a program, vacancy, schedule, or service
                        is available. Contact the school directly to confirm details before relying on them.
                    </p>
                    <p className="text-black font-normal text-base md:text-lg">
                        Any automated assistant content, when such a feature is available, may be incomplete or inaccurate and
                        is not an official school decision. The website chatbot is currently disabled.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">External sites and services</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        This website links to separate student, learning, and employment portals and may display embedded
                        third-party media. Those services have their own terms and privacy practices. SJSFI does not control
                        the operation of an external service through this website; review its terms before using it or
                        submitting information.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Content and intellectual property</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Unless otherwise stated, website text, design, and school marks are owned by or used with permission
                        by SJSFI. Third-party materials remain the property of their respective owners. You may link to public
                        pages, but may not represent the website or school as endorsing your use. Requests to reproduce
                        substantial site content should be directed to the school.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Availability and liability</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        SJSFI may change, suspend, or remove website features and content. The site is provided as available;
                        to the extent allowed by law, SJSFI does not guarantee uninterrupted access or that all information
                        will be error-free. Nothing in these terms excludes rights or liabilities that cannot lawfully be
                        excluded.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Privacy</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        Use of the website is also subject to the{" "}
                        <Link className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</Link>{" "}
                        and <Link className="underline underline-offset-2" href="/data-privacy">Data Privacy Notice</Link>.
                        These terms do not replace any notice or agreement that applies to a separate school portal.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Governing law and changes</h2>
                    <p className="text-black font-normal text-base md:text-lg">
                        These terms are governed by the laws of the Republic of the Philippines, subject to any mandatory
                        legal rights and procedures. SJSFI may revise them as the website changes; the updated date above
                        identifies the latest version.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-[#800000] font-semibold text-2xl md:text-3xl">Contact SJSFI</h2>
                    <div className="space-y-2 text-black font-normal text-base md:text-lg">
                        <p>Saint Joseph School of Fairview Inc.</p>
                        <p>Phase 8, Atherton, Quezon City, 1121 Metro Manila</p>
                        <p>Telephone: (02) 8-693-5661</p>
                        <p>Email: <a className="underline underline-offset-2" href="mailto:sjsfi96@gmail.com">sjsfi96@gmail.com</a></p>
                    </div>
                </section>
            </div>
        </div>
    );
}
