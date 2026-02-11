import {
  Controller,
  Get,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { EventService } from './event.service';

@Controller('events')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  // Create a new event
  @Post()
  createEvent(
    @Body()
    body: {
      meetId: string;
      name: string;
      code: string;
      maxAttempts?: number;
      rules?: any;
    },
  ) {
    return this.eventService.createEvent(body);
  }

  // Get all events
  @Get()
  getAllEvents() {
    return this.eventService.getAllEvents();
  }

  // Get single event by ID
  @Get(':id')
  getEventById(@Param('id') id: string) {
    return this.eventService.getEventById(id);
  }

  // Get events by meet ID
  @Get('meet/:meetId')
  getEventsByMeet(@Param('meetId') meetId: string) {
    return this.eventService.getEventsByMeet(meetId);
  }
}