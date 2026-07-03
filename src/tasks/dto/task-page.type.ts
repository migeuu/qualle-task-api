import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Task } from '../domain/task.entity';

@ObjectType()
export class TaskPage {
  @Field(() => [Task])
  items: Task[];

  @Field(() => Int)
  total: number;
}
