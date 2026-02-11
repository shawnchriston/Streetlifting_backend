import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { AttemptService } from './attempt.service'
import { Prisma } from '@prisma/client'

@Controller('attempts')
export class AttemptController {
  constructor(private readonly attemptService: AttemptService) {}

  @Post()
  create(@Body() data: Prisma.AttemptCreateInput) {
    return this.attemptService.create(data)
  }

  @Get()
  findAll() {
    return this.attemptService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.attemptService.findOne(id)
  }

  @Get('athlete/:athleteId')
  findByAthlete(@Param('athleteId') athleteId: string) {
    return this.attemptService.findByAthlete(athleteId)
  }

  @Get('meet/:meetId')
  findByMeet(@Param('meetId') meetId: string) {
    return this.attemptService.findByMeet(meetId)
  }

  @Get('event/:eventId')
  findByEvent(@Param('eventId') eventId: string) {
    return this.attemptService.findByEvent(eventId)
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.AttemptUpdateInput,
  ) {
    return this.attemptService.update(id, data)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.attemptService.remove(id)
  }
}
