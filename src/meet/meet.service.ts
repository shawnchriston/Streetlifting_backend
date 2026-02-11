import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MeetService {
  constructor(private prisma: PrismaService) {}

  createMeet(data: {
    name: string;
    date: Date;
    venue: string;
  }) {
    return this.prisma.meet.create({
      data,
    });
  }

  getAllMeets() {
    return this.prisma.meet.findMany({
      orderBy: { date: 'desc' },
    });
  }

  getMeetById(id: string) {
    return this.prisma.meet.findUnique({
      where: { id },
      include: {
        events: true,
        athletes: true,
      },
    });
  }
}
