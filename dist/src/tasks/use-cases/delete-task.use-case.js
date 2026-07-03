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
exports.DeleteTaskUseCase = void 0;
const common_1 = require("@nestjs/common");
const task_repository_1 = require("../repositories/task.repository");
const business_exceptions_1 = require("../../shared/exceptions/business.exceptions");
let DeleteTaskUseCase = class DeleteTaskUseCase {
    taskRepository;
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    async execute(id, userId) {
        const task = await this.taskRepository.findById(id);
        if (!task) {
            throw new business_exceptions_1.TaskNotFoundException();
        }
        if (task.creatorId !== userId) {
            throw new business_exceptions_1.NotTaskOwnerException();
        }
        return this.taskRepository.delete(id);
    }
};
exports.DeleteTaskUseCase = DeleteTaskUseCase;
exports.DeleteTaskUseCase = DeleteTaskUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [task_repository_1.TaskRepository])
], DeleteTaskUseCase);
//# sourceMappingURL=delete-task.use-case.js.map