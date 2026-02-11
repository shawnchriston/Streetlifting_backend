import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { MeetModule } from './meet/meet.module';
import { AthleteModule } from './athlete/athlete.module';
import { AttemptModule } from './attempt/attempt.module';
import { EventModule } from './event/event.module';

@Module({
  imports: [PrismaModule, MeetModule, AthleteModule, AttemptModule, EventModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
