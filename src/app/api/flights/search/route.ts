import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const departureDate = searchParams.get('departureDate');
    const passengers = parseInt(searchParams.get('passengers') || '1');
    const classType = searchParams.get('classType') || 'economy';

    if (!from || !to || !departureDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    // Parse departure date
    const departure = new Date(departureDate);
    const nextDay = new Date(departure);
    nextDay.setDate(nextDay.getDate() + 1);

    // Find airports
    const departureAirport = await db.airport.findFirst({
      where: {
        OR: [
          { code: from.toUpperCase() },
          { city: { contains: from, mode: 'insensitive' } },
        ],
      },
    });

    const arrivalAirport = await db.airport.findFirst({
      where: {
        OR: [
          { code: to.toUpperCase() },
          { city: { contains: to, mode: 'insensitive' } },
        ],
      },
    });

    if (!departureAirport || !arrivalAirport) {
      return NextResponse.json({
        success: true,
        flights: [],
        message: 'No airports found for the given cities',
      });
    }

    // Search for flights
    const flights = await db.flight.findMany({
      where: {
        departureAirportId: departureAirport.id,
        arrivalAirportId: arrivalAirport.id,
        departureTime: {
          gte: departure,
          lt: nextDay,
        },
        classType: classType,
        availableSeats: {
          gte: passengers,
        },
      },
      include: {
        airline: {
          select: {
            code: true,
            name: true,
            logoUrl: true,
            rating: true,
          },
        },
        departureAirport: {
          select: {
            code: true,
            name: true,
            city: true,
          },
        },
        arrivalAirport: {
          select: {
            code: true,
            name: true,
            city: true,
          },
        },
      },
      orderBy: {
        price: 'asc',
      },
      take: 50,
    });

    // Transform flights for the frontend
    const transformedFlights = flights.map((flight) => ({
      id: flight.id,
      flightNumber: flight.flightNumber,
      airline: flight.airline,
      departureAirport: flight.departureAirport,
      arrivalAirport: flight.arrivalAirport,
      departureTime: flight.departureTime.toISOString(),
      arrivalTime: flight.arrivalTime.toISOString(),
      duration: flight.duration,
      price: flight.price,
      currency: flight.currency,
      availableSeats: flight.availableSeats,
      totalSeats: flight.totalSeats,
      classType: flight.classType,
      aircraftType: flight.aircraftType || 'Boeing 777',
      amenities: flight.amenities ? JSON.parse(flight.amenities) : {
        wifi: true,
        meals: true,
        entertainment: true,
        powerOutlets: true,
      },
    }));

    return NextResponse.json({
      success: true,
      flights: transformedFlights,
      searchCriteria: {
        from: departureAirport.code,
        to: arrivalAirport.code,
        departureDate,
        passengers,
        classType,
      },
    });
  } catch (error) {
    console.error('Error searching flights:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to search flights' },
      { status: 500 }
    );
  }
}
