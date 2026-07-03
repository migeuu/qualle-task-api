import { User } from '../../auth/domain/user.entity';
import { Task } from '../../tasks/domain/task.entity';
export declare class Comment {
    id: string;
    content: string;
    task: Task;
    taskId: string;
    author: User;
    authorId: string;
    createdAt: Date;
    updatedAt: Date;
}
