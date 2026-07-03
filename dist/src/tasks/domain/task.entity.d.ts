import { User } from '../../auth/domain/user.entity';
import { Comment } from '../../comments/domain/comment.entity';
import { TaskStatus, TaskPriority } from './task.enums';
export declare class Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: Date;
    creator: User;
    creatorId: string;
    assignees: User[];
    comments: Comment[];
    createdAt: Date;
    updatedAt: Date;
}
