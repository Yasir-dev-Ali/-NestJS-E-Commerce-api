import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-users.dto';
import { UpdateUserDto } from './dto/update-users.dto';
import type { User } from './interfaces/user.interface'; 

@Controller('users')
export class UsersController {
  // Intramodular: UsersService injected from same module
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(
    @Body(ValidationPipe) createUserDto: CreateUserDto,
  ): User {
    return this.usersService.create(createUserDto);
  }

  @Get(':id')
  findById(@Param('id') id: string): User {
    return this.usersService.findById(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateUserDto: UpdateUserDto,
  ): User {
    return this.usersService.update(id, updateUserDto);
  }
}