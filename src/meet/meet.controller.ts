import {
  Controller,
  Get,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { MeetService } from './meet.service';

@Controller('meets')
export class MeetController {
  constructor(private readonly meetService: MeetService) {}

  // Create a new meet
  @Post()
  createMeet(
    @Body()
    body: {
      name: string;
      date: string;
      venue: string;
    },
  ) {
    return this.meetService.createMeet({
      name: body.name,
      date: new Date(body.date),
      venue: body.venue,
    });
  }

  // Get all meets
  @Get()
  getAllMeets() {
    return this.meetService.getAllMeets();
  }

  // Get single meet by ID
  @Get(':id')
  getMeetById(@Param('id') id: string) {
    return this.meetService.getMeetById(id);
  }
}
