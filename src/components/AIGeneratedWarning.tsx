import React from 'react';

export default function AIGeneratedWarning() {
    return (
        <aside role="note" className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4 sm:p-5">
            <div className="flex items-start gap-3">
                <div className="shrink-0">
                    <svg
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 text-amber-700"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
                <div>
                    <p className="text-sm leading-6 text-amber-950">
                        <strong>Content notice:</strong> This page contains AI-generated information and may be incomplete or inaccurate.
                        For official details, please{" "}
                        <a
                            href="https://www.facebook.com/sjsfi96/"
                            className="font-semibold underline underline-offset-2 hover:text-[#800000] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
                            title="Contact SJSFI on Facebook"
                        >
                            contact SJSFI directly
                        </a>
                        .
                    </p>
                </div>
            </div>
        </aside>
    );
}
