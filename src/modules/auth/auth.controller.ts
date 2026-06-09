import { Controller, Post, Body, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import type { Response as ExpressResponse } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/signIn')
  async signUp(
    @Body() createAuthDto: CreateAuthDto,
    @Res({ passthrough: true }) res: ExpressResponse,
  ) {
    return this.authService.signUp(createAuthDto, res);
  }

  @Post('/signIn')
  async signIn(
    @Body() createAuthDto: CreateAuthDto,
    @Res({ passthrough: true }) res: ExpressResponse,
  ) {
    return this.authService.signIn(createAuthDto, res);
  }

  // @Get()
  // findAll() {
  //   return this.authService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.authService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
  //   return this.authService.update(+id, updateAuthDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.authService.remove(+id);
  // }
}
