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
exports.CreateTaskUseCase = void 0;
const common_1 = require("@nestjs/common");
const task_repository_1 = require("../repositories/task.repository");
const user_repository_1 = require("../../auth/repositories/user.repository");
const events_service_1 = require("../../events/events.service");
const business_exceptions_1 = require("../../shared/exceptions/business.exceptions");
let CreateTaskUseCase = class CreateTaskUseCase {
    taskRepository;
    userRepository;
    eventsService;
    constructor(taskRepository, userRepository, eventsService) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
        this.eventsService = eventsService;
    }
    async execute(input, userId) {
        const creator = await this.userRepository.findById(userId);
        if (!creator) {
            throw new business_exceptions_1.UserNotFoundException();
        }
        const saved = await this.taskRepository.create({
            ...input,
            creatorId: userId,
        });
        const task = (await this.taskRepository.findById(saved.id));
        this.eventsService.taskUpdated(task);
        return task;
    }
};
exports.CreateTaskUseCase = CreateTaskUseCase;
exports.CreateTaskUseCase = CreateTaskUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [task_repository_1.TaskRepository,
        user_repository_1.UserRepository,
        events_service_1.EventsService])
], CreateTaskUseCase);
//# sourceMappingURL=create-task.use-case.js.map