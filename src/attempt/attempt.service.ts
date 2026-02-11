import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { Prisma } from '@prisma/client'

@Injectable()
export class AttemptService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.AttemptCreateInput) {
    return this.prisma.attempt.create({
      data,
    })
  }

  findAll() {
    return this.prisma.attempt.findMany({
      include: {
        athlete: true,
        meet: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
  }

  findOne(id: string) {
    return this.prisma.attempt.findUnique({
      where: { id },
      include: {
        athlete: true,
        meet: true,
      },
    })
  }

  findByAthlete(athleteId: string) {
    return this.prisma.attempt.findMany({
      where: { athleteId },
      orderBy: { attemptNumber: 'asc' },
    })
  }

  findByMeet(meetId: string) {
    return this.prisma.attempt.findMany({
      where: { meetId },
      include: {
        athlete: true,
        event: true,
      },
      orderBy: [
        { athlete: { name: 'asc' } },
        { event: { name: 'asc' } },
        { attemptNumber: 'asc' },
      ],
    })
  }

  findByEvent(eventId: string) {
    return this.prisma.attempt.findMany({
      where: { eventId },
      include: {
        athlete: true,
      },
      orderBy: [
        { athlete: { name: 'asc' } },
        { attemptNumber: 'asc' },
      ],
    })
  }

  update(id: string, data: Prisma.AttemptUpdateInput) {
    return this.prisma.attempt.update({
      where: { id },
      data,
    })
  }

  remove(id: string) {
    return this.prisma.attempt.delete({
      where: { id },
    })
  }
}
