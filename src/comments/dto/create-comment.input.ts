import { InputType, Field, ID } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateCommentInput {
  @Field(() => ID)
  @IsString()
  taskId: string;

  @Field()
  @IsString()
  @MaxLength(1000)
  content: string;
}
