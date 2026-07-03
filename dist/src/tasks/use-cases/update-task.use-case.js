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
exports.UpdateTaskUseCase = void 0;
const common_1 = require("@nestjs/common");
const task_repository_1 = require("../repositories/task.repository");
const events_service_1 = require("../../events/events.service");
const business_exceptions_1 = require("../../shared/exceptions/business.exceptions");
let UpdateTaskUseCase = class UpdateTaskUseCase {
    taskRepository;
    eventsService;
    constructor(taskRepository, eventsService) {
        this.taskRepository = taskRepository;
        this.eventsService = eventsService;
    }
    async execute(input, userId) {
        const task = await this.taskRepository.findById(input.id);
        if (!task) {
            throw new business_exceptions_1.TaskNotFoundException();
        }
        if (task.creatorId !== userId) {
            throw new business_exceptions_1.NotTaskOwnerException();
        }
        Object.assign(task, input);
        const saved = await this.taskRepository.save(task);
        const updated = (await this.taskRepository.findById(saved.id));
        this.eventsService.taskUpdated(updated);
        return updated;
    }
};
exports.UpdateTaskUseCase = UpdateTaskUseCase;
exports.UpdateTaskUseCase = UpdateTaskUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [task_repository_1.TaskRepository,
        events_service_1.EventsService])
], UpdateTaskUseCase);
//# sourceMappingURL=update-task.use-case.js.map