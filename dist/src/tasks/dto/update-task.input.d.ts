import { TaskStatus, TaskPriority } from '../domain/task.enums';
export declare class UpdateTaskInput {
    id: string;
    title?: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
}
