import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { AthleteService } from './athlete.service'
import { Prisma } from '@prisma/client'

@Controller('athletes')
export class AthleteController {
  constructor(private readonly athleteService: AthleteService) {}

  @Post()
  create(@Body() data: Prisma.AthleteCreateInput) {
    return this.athleteService.create(data)
  }

  @Get()
  findAll() {
    return this.athleteService.findAll()
  }

  @Get('meet/:meetId')
  findByMeet(@Param('meetId') meetId: string) {
    return this.athleteService.findByMeet(meetId)
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.AthleteUpdateInput,
  ) {
    return this.athleteService.update(id, data)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.athleteService.remove(id)
  }
}
