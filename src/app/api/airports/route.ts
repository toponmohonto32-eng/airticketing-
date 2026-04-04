import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const airports = await db.airport.findMany({
      select: {
        code: true,
        name: true,
        city: true,
        country: true,
      },
      orderBy: {
        city: 'asc',
      },
    });

    return NextResponse.json({
      success: true,
      airports,
    });
  } catch (error) {
    console.error('Error fetching airports:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch airports' },
      { status: 500 }
    );
  }
}
