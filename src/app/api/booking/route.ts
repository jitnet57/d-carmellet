import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { slotId } = await request.json();
    
    if (!slotId) {
      return NextResponse.json({ error: 'Slot ID is required' }, { status: 400 });
    }

    const slot = await prisma.slot.findUnique({
      where: { id: slotId }
    });

    if (!slot) {
      return NextResponse.json({ error: 'Slot not found' }, { status: 404 });
    }

    if (slot.status === 'RESERVED') {
      return NextResponse.json({ error: 'Slot is already reserved' }, { status: 400 });
    }

    // In a real app we would create a separate Booking record linked to user
    // Here we just mark the slot as RESERVED:
    const updatedSlot = await prisma.slot.update({
      where: { id: slotId },
      data: { status: 'RESERVED' }
    });

    return NextResponse.json(updatedSlot);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to process booking' }, { status: 500 });
  }
}
