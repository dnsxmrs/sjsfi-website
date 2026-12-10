import { NextResponse } from 'next/server';
import { prisma } from '@/services/prisma';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
    try {
        // Query an actual table (replace 'user' with any lightweight model in your schema)
        // so Supabase's PostgREST/Postgres activity tracker registers real DB activity
        await prisma.$queryRaw`SELECT now()`;

        return NextResponse.json(
            {
                message: 'Database connection is healthy',
                timestamp: new Date().toISOString(),
            },
            {
                status: 200,
                headers: {
                    'Cache-Control': 'no-store, no-cache, must-revalidate',
                },
            }
        );
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json(
            { message: 'Database connection failed', error: errorMessage },
            { status: 500 }
        );
    }
}