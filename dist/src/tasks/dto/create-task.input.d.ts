import { TaskStatus, TaskPriority } from '../domain/task.enums';
export declare class CreateTaskInput {
    title: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
}
