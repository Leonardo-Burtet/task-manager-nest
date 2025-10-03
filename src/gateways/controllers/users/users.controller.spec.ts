import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  UnprocessableEntityException,
} from '@nestjs/common';

import { CreateUserDto } from './dtos/create-user.dto';
import { GetUserByIdService } from 'src/domain/use-cases/users/get-user-by-id.service';
import { CreateUserService } from 'src/domain/use-cases/users/create-user.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserService,
    private readonly getUserByIdUseCase: GetUserByIdService,
  ) {}

  @Get(':id')
  async findOne(@Param('id') id: number) {
    try {
      return this.getUserByIdUseCase.execute(id);
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    try {
      return this.createUserUseCase.execute(createUserDto);
    } catch (error) {
      throw new UnprocessableEntityException(error);
    }
  }
}
