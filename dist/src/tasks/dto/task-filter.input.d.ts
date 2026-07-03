import { TaskStatus, TaskPriority } from '../domain/task.enums';
export declare class TaskFilterInput {
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
}
