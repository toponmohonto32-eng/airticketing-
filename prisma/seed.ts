import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const airports = [
  { code: 'JFK', name: 'John F. Kennedy International Airport', city: 'New York', country: 'USA', latitude: 40.6413, longitude: -73.7781, timezone: 'America/New_York', terminals: 8 },
  { code: 'LAX', name: 'Los Angeles International Airport', city: 'Los Angeles', country: 'USA', latitude: 33.9425, longitude: -118.4081, timezone: 'America/Los_Angeles', terminals: 9 },
  { code: 'LHR', name: 'London Heathrow Airport', city: 'London', country: 'UK', latitude: 51.4700, longitude: -0.4543, timezone: 'Europe/London', terminals: 4 },
  { code: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'UAE', latitude: 25.2532, longitude: 55.3657, timezone: 'Asia/Dubai', terminals: 3 },
  { code: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'Singapore', latitude: 1.3644, longitude: 103.9915, timezone: 'Asia/Singapore', terminals: 4 },
  { code: 'HKG', name: 'Hong Kong International Airport', city: 'Hong Kong', country: 'China', latitude: 22.3080, longitude: 113.9185, timezone: 'Asia/Hong_Kong', terminals: 2 },
  { code: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France', latitude: 49.0097, longitude: 2.5479, timezone: 'Europe/Paris', terminals: 3 },
  { code: 'SYD', name: 'Sydney Kingsford Smith Airport', city: 'Sydney', country: 'Australia', latitude: -33.9399, longitude: 151.1753, timezone: 'Australia/Sydney', terminals: 3 },
  { code: 'NRT', name: 'Narita International Airport', city: 'Tokyo', country: 'Japan', latitude: 35.7720, longitude: 140.3929, timezone: 'Asia/Tokyo', terminals: 3 },
  { code: 'ICN', name: 'Incheon International Airport', city: 'Seoul', country: 'South Korea', latitude: 37.4602, longitude: 126.4407, timezone: 'Asia/Seoul', terminals: 2 },
  { code: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', latitude: 50.0379, longitude: 8.5622, timezone: 'Europe/Berlin', terminals: 2 },
  { code: 'AMS', name: 'Amsterdam Airport Schiphol', city: 'Amsterdam', country: 'Netherlands', latitude: 52.3105, longitude: 4.7683, timezone: 'Europe/Amsterdam', terminals: 1 },
  { code: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'Thailand', latitude: 13.6900, longitude: 100.7501, timezone: 'Asia/Bangkok', terminals: 1 },
  { code: 'MIA', name: 'Miami International Airport', city: 'Miami', country: 'USA', latitude: 25.7959, longitude: -80.2870, timezone: 'America/New_York', terminals: 3 },
  { code: 'ORD', name: "O'Hare International Airport", city: 'Chicago', country: 'USA', latitude: 41.9742, longitude: -87.9073, timezone: 'America/Chicago', terminals: 4 },
];

const airlines = [
  { code: 'EK', name: 'Emirates', country: 'UAE', rating: 4.8, isPopular: true },
  { code: 'SQ', name: 'Singapore Airlines', country: 'Singapore', rating: 4.9, isPopular: true },
  { code: 'QF', name: 'Qantas', country: 'Australia', rating: 4.5, isPopular: true },
  { code: 'CX', name: 'Cathay Pacific', country: 'Hong Kong', rating: 4.6, isPopular: true },
  { code: 'LH', name: 'Lufthansa', country: 'Germany', rating: 4.4, isPopular: true },
  { code: 'BA', name: 'British Airways', country: 'UK', rating: 4.3, isPopular: true },
  { code: 'AF', name: 'Air France', country: 'France', rating: 4.2, isPopular: true },
  { code: 'JL', name: 'Japan Airlines', country: 'Japan', rating: 4.7, isPopular: true },
  { code: 'KE', name: 'Korean Air', country: 'South Korea', rating: 4.5, isPopular: true },
  { code: 'AA', name: 'American Airlines', country: 'USA', rating: 4.0, isPopular: true },
  { code: 'UA', name: 'United Airlines', country: 'USA', rating: 3.9, isPopular: true },
  { code: 'DL', name: 'Delta Air Lines', country: 'USA', rating: 4.1, isPopular: true },
  { code: 'TG', name: 'Thai Airways', country: 'Thailand', rating: 4.3, isPopular: true },
  { code: 'KL', name: 'KLM', country: 'Netherlands', rating: 4.4, isPopular: true },
  { code: 'QR', name: 'Qatar Airways', country: 'Qatar', rating: 4.8, isPopular: true },
];

async function generateFlights() {
  const flights = [];
  const now = new Date();
  
  const routes = [
    { from: 'JFK', to: 'LAX', basePrice: 299, duration: 360 },
    { from: 'JFK', to: 'LHR', basePrice: 449, duration: 420 },
    { from: 'LAX', to: 'SYD', basePrice: 799, duration: 900 },
    { from: 'LHR', to: 'DXB', basePrice: 399, duration: 390 },
    { from: 'DXB', to: 'SIN', basePrice: 349, duration: 450 },
    { from: 'SIN', to: 'SYD', basePrice: 449, duration: 480 },
    { from: 'HKG', to: 'NRT', basePrice: 249, duration: 240 },
    { from: 'CDG', to: 'JFK', basePrice: 499, duration: 480 },
    { from: 'SYD', to: 'LAX', basePrice: 749, duration: 840 },
    { from: 'NRT', to: 'SFO', basePrice: 599, duration: 600 },
    { from: 'ICN', to: 'LAX', basePrice: 649, duration: 660 },
    { from: 'FRA', to: 'BKK', basePrice: 549, duration: 630 },
    { from: 'AMS', to: 'JFK', basePrice: 429, duration: 450 },
    { from: 'BKK', to: 'SYD', basePrice: 399, duration: 540 },
    { from: 'MIA', to: 'CDG', basePrice: 479, duration: 540 },
    { from: 'ORD', to: 'LHR', basePrice: 449, duration: 480 },
    { from: 'JFK', to: 'DXB', basePrice: 599, duration: 780 },
    { from: 'LAX', to: 'NRT', basePrice: 549, duration: 660 },
    { from: 'SIN', to: 'LHR', basePrice: 649, duration: 840 },
    { from: 'DXB', to: 'SYD', basePrice: 699, duration: 840 },
  ];

  const airlineCodes = ['EK', 'SQ', 'QF', 'CX', 'LH', 'BA', 'AF', 'JL', 'KE', 'AA', 'UA', 'DL', 'TG', 'KL', 'QR'];
  const classTypes = ['economy', 'business', 'first'];
  const aircraftTypes = ['Boeing 777-300ER', 'Airbus A350-900', 'Boeing 787-9 Dreamliner', 'Airbus A380-800', 'Boeing 747-8'];

  for (const route of routes) {
    // Generate multiple flights per route over next 30 days
    for (let day = 0; day < 30; day++) {
      // 2-4 flights per day
      const flightsPerDay = Math.floor(Math.random() * 3) + 2;
      
      for (let i = 0; i < flightsPerDay; i++) {
        const airlineCode = airlineCodes[Math.floor(Math.random() * airlineCodes.length)];
        const classType = classTypes[Math.floor(Math.random() * classTypes.length)];
        const aircraftType = aircraftTypes[Math.floor(Math.random() * aircraftTypes.length)];
        
        // Price variation based on class
        let priceMultiplier = 1;
        if (classType === 'business') priceMultiplier = 2.5;
        if (classType === 'first') priceMultiplier = 4;
        
        // Random price variation
        const priceVariation = 0.8 + Math.random() * 0.4;
        
        const departureDate = new Date(now);
        departureDate.setDate(departureDate.getDate() + day);
        departureDate.setHours(6 + Math.floor(Math.random() * 14), Math.floor(Math.random() * 60));
        
        const arrivalDate = new Date(departureDate);
        arrivalDate.setMinutes(arrivalDate.getMinutes() + route.duration);

        const basePrice = Math.round(route.basePrice * priceMultiplier * priceVariation);
        
        flights.push({
          flightNumber: `${airlineCode}${1000 + Math.floor(Math.random() * 9000)}`,
          airlineCode,
          fromCode: route.from,
          toCode: route.to,
          departureTime: departureDate.toISOString(),
          arrivalTime: arrivalDate.toISOString(),
          duration: route.duration + Math.floor(Math.random() * 60) - 30,
          price: basePrice,
          classType,
          aircraftType,
          availableSeats: Math.floor(Math.random() * 200) + 20,
          totalSeats: 250 + Math.floor(Math.random() * 150),
          amenities: JSON.stringify({
            wifi: Math.random() > 0.3,
            meals: true,
            entertainment: Math.random() > 0.2,
            powerOutlets: Math.random() > 0.4,
            usbPorts: Math.random() > 0.3,
            legroom: classType === 'economy' ? 'standard' : 'extra',
          }),
        });
      }
    }
  }

  return flights;
}

async function main() {
  console.log('Seeding airports...');
  for (const airport of airports) {
    await prisma.airport.upsert({
      where: { code: airport.code },
      update: airport,
      create: airport,
    });
  }
  console.log(`Created ${airports.length} airports`);

  console.log('Seeding airlines...');
  for (const airline of airlines) {
    await prisma.airline.upsert({
      where: { code: airline.code },
      update: airline,
      create: airline,
    });
  }
  console.log(`Created ${airlines.length} airlines`);

  console.log('Generating flights...');
  const flights = await generateFlights();
  
  console.log('Seeding flights...');
  let count = 0;
  for (const flight of flights) {
    const airline = await prisma.airline.findUnique({ where: { code: flight.airlineCode } });
    const departureAirport = await prisma.airport.findUnique({ where: { code: flight.fromCode } });
    const arrivalAirport = await prisma.airport.findUnique({ where: { code: flight.toCode } });

    if (airline && departureAirport && arrivalAirport) {
      await prisma.flight.create({
        data: {
          flightNumber: flight.flightNumber,
          airlineId: airline.id,
          departureAirportId: departureAirport.id,
          arrivalAirportId: arrivalAirport.id,
          departureTime: new Date(flight.departureTime),
          arrivalTime: new Date(flight.arrivalTime),
          duration: flight.duration,
          price: flight.price,
          classType: flight.classType,
          aircraftType: flight.aircraftType,
          availableSeats: flight.availableSeats,
          totalSeats: flight.totalSeats,
          amenities: flight.amenities,
        },
      });
      count++;
    }
  }
  console.log(`Created ${count} flights`);

  console.log('Database seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
