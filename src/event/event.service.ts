import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EventService {
  constructor(private prisma: PrismaService) {}

  createEvent(data: {
    meetId: string;
    name: string;
    code: string;
    maxAttempts?: number;
    rules?: any;
  }) {
    return this.prisma.event.create({
      data: {
        meetId: data.meetId,
        name: data.name,
        code: data.code,
        maxAttempts: data.maxAttempts || 3,
        rules: data.rules || {},
      },
    });
  }

  getAllEvents() {
    return this.prisma.event.findMany({
      include: {
        meet: true,
        attempts: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  getEventById(id: string) {
    return this.prisma.event.findUnique({
      where: { id },
      include: {
        meet: true,
        attempts: {
          include: {
            athlete: true,
          },
        },
      },
    });
  }

  getEventsByMeet(meetId: string) {
    return this.prisma.event.findMany({
      where: { meetId },
      include: {
        attempts: true,
      },
    });
  }
}