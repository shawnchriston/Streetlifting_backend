import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { Prisma } from '@prisma/client'

@Injectable()
export class AthleteService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.AthleteCreateInput) {
    return this.prisma.athlete.create({
      data,
    })
  }

  findAll() {
    return this.prisma.athlete.findMany({
      orderBy: { createdAt: 'desc' },
    })
  }

  findByMeet(meetId: string) {
    return this.prisma.athlete.findMany({
      where: { meetId },
      orderBy: { createdAt: 'desc' },
    })
  }

  update(id: string, data: Prisma.AthleteUpdateInput) {
    return this.prisma.athlete.update({
      where: { id },
      data,
    })
  }

  remove(id: string) {
    return this.prisma.athlete.delete({
      where: { id },
    })
  }
}
