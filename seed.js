import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const today = new Date();
  
  // Create slots for the next 60 days
  for (let i = 0; i < 60; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];

    // Only create slots for Thu, Fri, Sat, Sun
    const dayOfWeek = d.getDay();
    if (dayOfWeek >= 4 || dayOfWeek === 0) {
      const sessions = [
        { name: "L'Aube Session", startTime: "11:00", endTime: "16:00", price: 8500000, status: "OPEN" },
        { name: "Crépuscule Session", startTime: "17:00", endTime: "22:00", price: 8500000, status: "OPEN" },
        { name: "Minuit Private", startTime: "23:00", endTime: "04:00", price: 5500000, status: "OPEN" }
      ];

      // Randomly make some reserved so it looks real
      for (const s of sessions) {
        if (Math.random() < 0.3) {
          s.status = "RESERVED";
        }
        
        await prisma.slot.upsert({
          where: {
            date_name: {
              date: dateStr,
              name: s.name
            }
          },
          update: {},
          create: {
            date: dateStr,
            name: s.name,
            startTime: s.startTime,
            endTime: s.endTime,
            price: s.price,
            status: s.status
          }
        });
      }
    }
  }

  console.log("Database seeded with sample availability dates!");
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
