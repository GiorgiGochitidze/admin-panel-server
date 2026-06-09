import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schema/UserAuth.schema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Response as ExpressResponse } from 'express';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
  ) {}

  async create(
    createAuthDto: CreateAuthDto,
    res: ExpressResponse,
  ): Promise<UserDocument> {
    const { email, password } = createAuthDto;

    try {
      const existingUser = await this.userModel.findOne({ email });
      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      // Cast to UserDocument so TS knows the shape
      const newUser = (await this.userModel.create({
        email,
        password: hashedPassword,
        role: 'admin' as const,
      })) as UserDocument;

      const payload = {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
      };

      const token = await this.jwtService.signAsync(payload);

      res.cookie('access_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return newUser;
    } catch (error: unknown) {
      // Re-throw NestJS HTTP exceptions as-is (ConflictException, etc.)
      if (error instanceof Error && 'status' in error) {
        throw error;
      }
      // Any other unexpected error → wrap in 500
      throw new InternalServerErrorException(
        error instanceof Error
          ? error.message
          : 'Unexpected error during registration',
      );
    }
  }

  //   findAll() {
  //     return `This action returns all auth`;
  //   }

  //   findOne(id: number) {
  //     return `This action returns a #${id} auth`;
  //   }

  //   update(id: number, _updateAuthDto: UpdateAuthDto) {
  //     // ← prefix with _ to silence unused warning
  //     return `This action updates a #${id} auth`;
  //   }

  //   remove(id: number) {
  //     return `This action removes a #${id} auth`;
  //   }
}
