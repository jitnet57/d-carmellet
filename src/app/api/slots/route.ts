import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const year = searchParams.get('year');
  const month = searchParams.get('month');

  if (!year || !month) {
    return NextResponse.json({ error: 'Year and month are required' }, { status: 400 });
  }

  // Format month to 2 digits
  const monthStr = month.padStart(2, '0');
  const prefix = `${year}-${monthStr}-`;

  try {
    const slots = await prisma.slot.findMany({
      where: {
        date: {
          startsWith: prefix
        }
      },
      orderBy: [
        { date: 'asc' },
        { startTime: 'asc' }
      ]
    });
    
    return NextResponse.json(slots);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch slots' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // basic validation
    if (!data.date || !data.name || !data.startTime || !data.endTime) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const slot = await prisma.slot.upsert({
      where: {
        date_name: {
          date: data.date,
          name: data.name
        }
      },
      update: {
        status: data.status || 'OPEN',
        price: data.price || 8500000
      },
      create: {
        date: data.date,
        name: data.name,
        startTime: data.startTime,
        endTime: data.endTime,
        status: data.status || 'OPEN',
        price: data.price || 8500000
      }
    });

    return NextResponse.json(slot);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to save slot' }, { status: 500 });
  }
}
