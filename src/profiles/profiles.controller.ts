import { Controller, Get, Param, Query } from '@nestjs/common';

@Controller('profiles')
export class ProfilesController {
  @Get()
  getProfiles(@Query('name') name: string) {
    return [{ name }];
  }

  @Get(':id')
  getProfileById(@Param('id') id: string) {
    return { id };
  }
}
