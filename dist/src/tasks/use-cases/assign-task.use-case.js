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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignTaskUseCase = void 0;
const common_1 = require("@nestjs/common");
const task_repository_1 = require("../repositories/task.repository");
const user_repository_1 = require("../../auth/repositories/user.repository");
const events_service_1 = require("../../events/events.service");
const business_exceptions_1 = require("../../shared/exceptions/business.exceptions");
let AssignTaskUseCase = class AssignTaskUseCase {
    taskRepository;
    userRepository;
    eventsService;
    constructor(taskRepository, userRepository, eventsService) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
        this.eventsService = eventsService;
    }
    async execute(taskId, userId) {
        const task = await this.taskRepository.findByIdWithAssignees(taskId);
        if (!task) {
            throw new business_exceptions_1.TaskNotFoundException();
        }
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new business_exceptions_1.UserNotFoundException();
        }
        const alreadyAssigned = task.assignees.some((u) => u.id === userId);
        if (!alreadyAssigned) {
            task.assignees.push(user);
            await this.taskRepository.save(task);
        }
        const fullTask = (await this.taskRepository.findById(taskId));
        if (!alreadyAssigned) {
            this.eventsService.taskAssigned(fullTask, userId);
        }
        return fullTask;
    }
};
exports.AssignTaskUseCase = AssignTaskUseCase;
exports.AssignTaskUseCase = AssignTaskUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [task_repository_1.TaskRepository,
        user_repository_1.UserRepository,
        events_service_1.EventsService])
], AssignTaskUseCase);
//# sourceMappingURL=assign-task.use-case.js.map