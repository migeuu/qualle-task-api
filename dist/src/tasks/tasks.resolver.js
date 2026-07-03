"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const task_entity_1 = require("./domain/task.entity");
const task_page_type_1 = require("./dto/task-page.type");
const task_subscription_types_1 = require("./dto/task-subscription.types");
const create_task_input_1 = require("./dto/create-task.input");
const update_task_input_1 = require("./dto/update-task.input");
const task_filter_input_1 = require("./dto/task-filter.input");
const pagination_input_1 = require("./dto/pagination.input");
const assign_task_input_1 = require("./dto/assign-task.input");
const create_task_use_case_1 = require("./use-cases/create-task.use-case");
const update_task_use_case_1 = require("./use-cases/update-task.use-case");
const delete_task_use_case_1 = require("./use-cases/delete-task.use-case");
const get_task_use_case_1 = require("./use-cases/get-task.use-case");
const list_tasks_use_case_1 = require("./use-cases/list-tasks.use-case");
const assign_task_use_case_1 = require("./use-cases/assign-task.use-case");
const events_service_1 = require("../events/events.service");
const jwt_auth_guard_1 = require("../shared/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../shared/decorators/current-user.decorator");
let TasksResolver = class TasksResolver {
    createTaskUseCase;
    updateTaskUseCase;
    deleteTaskUseCase;
    getTaskUseCase;
    listTasksUseCase;
    assignTaskUseCase;
    eventsService;
    constructor(createTaskUseCase, updateTaskUseCase, deleteTaskUseCase, getTaskUseCase, listTasksUseCase, assignTaskUseCase, eventsService) {
        this.createTaskUseCase = createTaskUseCase;
        this.updateTaskUseCase = updateTaskUseCase;
        this.deleteTaskUseCase = deleteTaskUseCase;
        this.getTaskUseCase = getTaskUseCase;
        this.listTasksUseCase = listTasksUseCase;
        this.assignTaskUseCase = assignTaskUseCase;
        this.eventsService = eventsService;
    }
    async tasks(filter, pagination) {
        return this.listTasksUseCase.execute(filter, pagination);
    }
    async task(id) {
        return this.getTaskUseCase.execute(id);
    }
    async createTask(input, user) {
        return this.createTaskUseCase.execute(input, user.sub);
    }
    async updateTask(input, user) {
        return this.updateTaskUseCase.execute(input, user.sub);
    }
    async deleteTask(id, user) {
        return this.deleteTaskUseCase.execute(id, user.sub);
    }
    async assignTask(input) {
        return this.assignTaskUseCase.execute(input.taskId, input.userId);
    }
    taskUpdated(user) {
        return this.eventsService.filterTaskUpdated(user.sub);
    }
    taskAssigned(user) {
        return this.eventsService.filterTaskAssigned(user.sub);
    }
};
exports.TasksResolver = TasksResolver;
__decorate([
    (0, graphql_1.Query)(() => task_page_type_1.TaskPage),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, graphql_1.Args)('filter', { nullable: true })),
    __param(1, (0, graphql_1.Args)('pagination', { nullable: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [task_filter_input_1.TaskFilterInput,
        pagination_input_1.PaginationInput]),
    __metadata("design:returntype", Promise)
], TasksResolver.prototype, "tasks", null);
__decorate([
    (0, graphql_1.Query)(() => task_entity_1.Task),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, graphql_1.Args)('id', { type: () => graphql_1.ID })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TasksResolver.prototype, "task", null);
__decorate([
    (0, graphql_1.Mutation)(() => task_entity_1.Task),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, graphql_1.Args)('input')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_task_input_1.CreateTaskInput, Object]),
    __metadata("design:returntype", Promise)
], TasksResolver.prototype, "createTask", null);
__decorate([
    (0, graphql_1.Mutation)(() => task_entity_1.Task),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, graphql_1.Args)('input')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_task_input_1.UpdateTaskInput, Object]),
    __metadata("design:returntype", Promise)
], TasksResolver.prototype, "updateTask", null);
__decorate([
    (0, graphql_1.Mutation)(() => Boolean),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, graphql_1.Args)('id', { type: () => graphql_1.ID })),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TasksResolver.prototype, "deleteTask", null);
__decorate([
    (0, graphql_1.Mutation)(() => task_entity_1.Task),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [assign_task_input_1.AssignTaskInput]),
    __metadata("design:returntype", Promise)
], TasksResolver.prototype, "assignTask", null);
__decorate([
    (0, graphql_1.Subscription)(() => task_subscription_types_1.TaskUpdatedPayload),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TasksResolver.prototype, "taskUpdated", null);
__decorate([
    (0, graphql_1.Subscription)(() => task_subscription_types_1.TaskAssignedPayload),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TasksResolver.prototype, "taskAssigned", null);
exports.TasksResolver = TasksResolver = __decorate([
    (0, graphql_1.Resolver)(() => task_entity_1.Task),
    __metadata("design:paramtypes", [create_task_use_case_1.CreateTaskUseCase,
        update_task_use_case_1.UpdateTaskUseCase,
        delete_task_use_case_1.DeleteTaskUseCase,
        get_task_use_case_1.GetTaskUseCase,
        list_tasks_use_case_1.ListTasksUseCase,
        assign_task_use_case_1.AssignTaskUseCase,
        events_service_1.EventsService])
], TasksResolver);
//# sourceMappingURL=tasks.resolver.js.map