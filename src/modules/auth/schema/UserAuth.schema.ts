import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import type { UserRole } from '../entities/auth.entity';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, type: String, unique: true })
  email!: string;

  @Prop({ required: true, type: String })
  password!: string;

  @Prop({ required: true, type: String })
  role!: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);
