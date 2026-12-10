import { ArrowUpRight, Facebook } from "lucide-react";

export default function SocialMedia() {
    return (
        <section aria-labelledby="school-social-title" className="bg-white px-6 py-12 md:px-16 lg:px-32">
            <div className="mx-auto max-w-7xl">
                <h2 id="school-social-title" className="text-2xl font-semibold text-[#800000] sm:text-3xl">
                    Stay connected with SJSFI
                </h2>
                <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
                    Follow our official channels for school updates and stories from the Josephian community.
                </p>
                <div className="mt-8 grid min-w-0 gap-8 md:grid-cols-3">
                    <a
                        href="https://www.facebook.com/sjsfi96/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-56 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-sjsfi-maroon/30 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sjsfi-maroon md:col-span-1"
                    >
                        <div>
                            <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-sjsfi-maroon text-white">
                                <Facebook aria-hidden="true" size={24} />
                            </span>
                            <p className="text-lg font-semibold text-sjsfi-maroon">Official Facebook page</p>
                            <p className="mt-2 text-base leading-relaxed text-slate-700">
                                Follow SJSFI for school announcements, events, and updates.
                            </p>
                        </div>
                        <span className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-sjsfi-maroon">
                            Visit Facebook page
                            <ArrowUpRight aria-hidden="true" size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                    </a>
                    <div className="min-w-0 md:col-span-2">
                        <iframe
                            className="aspect-video w-full rounded-lg border-0 shadow-sm"
                            src="https://www.youtube.com/embed/fJZRIn3fd5o"
                            title="SJSFI school video highlights"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
