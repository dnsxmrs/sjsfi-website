"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import type { CarouselSlide } from "@/app/_actions/home";
import Link from "next/link";

import "@/app/globals.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ClientCarouselProps {
    slides: CarouselSlide[];
}

export default function ClientCarousel({ slides }: ClientCarouselProps) {
    const [swiper, setSwiper] = useState<SwiperInstance | null>(null);

    useEffect(() => {
        if (!swiper) return;

        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        const syncAutoplay = () => {
            if (motionPreference.matches) {
                swiper.autoplay.stop();
            } else {
                swiper.autoplay.start();
            }
        };

        syncAutoplay();
        motionPreference.addEventListener("change", syncAutoplay);
        return () => motionPreference.removeEventListener("change", syncAutoplay);
    }, [swiper]);

    if (slides.length === 0) {
        return (
            <section
                aria-labelledby="school-welcome-title"
                className="relative flex min-h-[calc(100svh-5.625rem)] items-center overflow-hidden bg-[#800000] px-6 py-20 text-white sm:px-10 lg:px-20"
            >
                <Image
                    src="/assets/texture-background.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    priority
                    className="object-cover opacity-20"
                />
                <div className="relative z-10 mx-auto w-full max-w-6xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#FFD700] sm:text-base">
                        Saint Joseph School of Fairview, Inc.
                    </p>
                    <h1 id="school-welcome-title" className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                        Welcome to SJSFI
                    </h1>
                    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
                        Explore our academic programs and find the information you need to join the Josephian community.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="/be-a-josephian"
                            className="inline-flex min-h-11 items-center rounded-md bg-[#FFD700] px-5 py-3 font-semibold text-[#4A1717] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Enrollment information
                        </Link>
                        <Link
                            href="/what-we-offer"
                            className="inline-flex min-h-11 items-center rounded-md border border-white/80 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD700]"
                        >
                            Explore programs
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <div className="relative h-[calc(100vh-90px)] min-h-[32rem] w-full">
            <Swiper
                spaceBetween={0}
                slidesPerView={1}
                modules={[Pagination, Autoplay]}
                pagination={{
                    clickable: true,
                    renderBullet: (index, className) =>
                        `<button type="button" class="${className}" aria-label="Go to slide ${index + 1}"></button>`,
                }}
                role="region"
                aria-roledescription="carousel"
                aria-label="School highlights"
                loop={slides.length > 1}
                onSwiper={setSwiper}
                autoplay={{
                    delay: 8000,
                    disableOnInteraction: false,
                }}
                className="w-full h-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide
                        key={slide.id}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${index + 1} of ${slides.length}`}
                        className="relative h-full w-full"
                    >
                        <Image
                            src={slide.imageUrl}
                            alt={slide.altText ?? slide.title}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />
                        {/* Optional overlay for better content visibility */}
                        <div className="absolute inset-0 bg-black opacity-60"></div>
                        <div className="absolute inset-x-0 bottom-15 flex flex-col text-left z-10 px-4 py-8 md:px-12 md:py-16 lg:px-20">
                            <div className="max-w-4xl">
                                {index === 0 ? (
                                    <h1 className="mb-2 text-2xl font-semibold text-[#FFD700] drop-shadow-lg sm:text-3xl md:mb-4 md:text-5xl">
                                        {slide.title}
                                    </h1>
                                ) : (
                                    <h2 className="mb-2 text-2xl font-semibold text-[#FFD700] drop-shadow-lg sm:text-3xl md:mb-4 md:text-5xl">
                                        {slide.title}
                                    </h2>
                                )}
                                <p className="text-sm sm:text-base md:text-lg font-normal drop-shadow-md text-white">
                                    {slide.description}
                                </p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
