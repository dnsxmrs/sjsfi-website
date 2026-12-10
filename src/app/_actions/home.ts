'use server';

import { prisma } from '@/services/prisma';

export interface CarouselSlide {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    altText?: string | null;
    isActive: boolean;
}

export async function getCarouselSlides(): Promise<CarouselSlide[]> {
    try {
        const slides = await prisma.carousel.findMany({
            where: {
                isActive: true,
                deletedAt: null,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return slides.map((slide) => ({
            id: slide.id,
            title: slide.title,
            description: slide.description,
            imageUrl: slide.imageUrl,
            altText: slide.altText,
            isActive: slide.isActive,
        }));
    } catch (error) {
        console.error('Error fetching carousel slides:', error);
        return [];
    }
}
