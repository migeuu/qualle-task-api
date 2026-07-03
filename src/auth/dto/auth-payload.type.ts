import { Field, ObjectType } from '@nestjs/graphql';
import { User } from '../domain/user.entity';

@ObjectType()
export class AuthPayload {
  @Field()
  accessToken: string;

  @Field(() => User)
  user: User;
}
