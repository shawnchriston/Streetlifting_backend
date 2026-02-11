import { Module } from '@nestjs/common'
import { MeetService } from './meet.service'
import { MeetController } from './meet.controller'
import { PrismaModule } from '../prisma/prisma.module'

@Module({
  imports: [PrismaModule], // 👈 REQUIRED
  controllers: [MeetController],
  providers: [MeetService],
})
export class MeetModule {}
