
import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { UsersService } from './users.service';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({
  path: 'users',
  version: '1',
})
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET CURRENT USER PROFILE
  @Get('me')
  async getMyProfile(
    @Req() request: { user: { userId: string } },
  ) {
    return this.usersService.findProfileById(request.user.userId);
  }

  // UPDATE CURRENT USER PROFILE
  @Patch('me')
  async updateMyProfile(
    @Req() request: { user: { userId: string } },
    @Body() dto: UpdateUserProfileDto,
  ) {
    return this.usersService.updateProfile(
      request.user.userId,
      dto,
    );
  }
}
