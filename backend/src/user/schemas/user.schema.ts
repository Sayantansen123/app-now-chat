import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

//defining the user schema
@Schema({ timestamps: true })
export class User extends Document {
  //defining the Prop means adding fields inside the schema
  @Prop({ unique: true, required: true })
  username: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  password: string; // hashed

  @Prop()
  displayName?: string;

  @Prop()
  avatarUrl?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
