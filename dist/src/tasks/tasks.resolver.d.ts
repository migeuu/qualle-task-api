import { Task } from './domain/task.entity';
import { TaskPage } from './dto/task-page.type';
import { CreateTaskInput } from './dto/create-task.input';
import { UpdateTaskInput } from './dto/update-task.input';
import { TaskFilterInput } from './dto/task-filter.input';
import { PaginationInput } from './dto/pagination.input';
import { AssignTaskInput } from './dto/assign-task.input';
import { CreateTaskUseCase } from './use-cases/create-task.use-case';
import { UpdateTaskUseCase } from './use-cases/update-task.use-case';
import { DeleteTaskUseCase } from './use-cases/delete-task.use-case';
import { GetTaskUseCase } from './use-cases/get-task.use-case';
import { ListTasksUseCase } from './use-cases/list-tasks.use-case';
import { AssignTaskUseCase } from './use-cases/assign-task.use-case';
import { EventsService } from '../events/events.service';
export declare class TasksResolver {
    private readonly createTaskUseCase;
    private readonly updateTaskUseCase;
    private readonly deleteTaskUseCase;
    private readonly getTaskUseCase;
    private readonly listTasksUseCase;
    private readonly assignTaskUseCase;
    private readonly eventsService;
    constructor(createTaskUseCase: CreateTaskUseCase, updateTaskUseCase: UpdateTaskUseCase, deleteTaskUseCase: DeleteTaskUseCase, getTaskUseCase: GetTaskUseCase, listTasksUseCase: ListTasksUseCase, assignTaskUseCase: AssignTaskUseCase, eventsService: EventsService);
    tasks(filter?: TaskFilterInput, pagination?: PaginationInput): Promise<TaskPage>;
    task(id: string): Promise<Task>;
    createTask(input: CreateTaskInput, user: {
        sub: string;
    }): Promise<Task>;
    updateTask(input: UpdateTaskInput, user: {
        sub: string;
    }): Promise<Task>;
    deleteTask(id: string, user: {
        sub: string;
    }): Promise<boolean>;
    assignTask(input: AssignTaskInput): Promise<Task>;
    taskUpdated(user: {
        sub: string;
    }): AsyncGenerator<{
        taskUpdated: Task;
    }, void, unknown>;
    taskAssigned(user: {
        sub: string;
    }): AsyncGenerator<{
        taskAssigned: Task;
    }, void, unknown>;
}
