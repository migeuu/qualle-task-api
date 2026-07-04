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
exports.TaskRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("../domain/task.entity");
let TaskRepository = class TaskRepository {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async findById(id) {
        return this.repo.findOne({
            where: { id },
            relations: ['creator', 'assignees', 'comments', 'comments.author'],
        });
    }
    async findByIdWithAssignees(id) {
        return this.repo.findOne({
            where: { id },
            relations: ['assignees'],
        });
    }
    async findAll(filter, pagination) {
        const { page = 1, limit = 10 } = pagination || {};
        const where = {};
        if (filter?.status)
            where.status = filter.status;
        if (filter?.priority)
            where.priority = filter.priority;
        if (filter?.dueDate)
            where.dueDate = filter.dueDate;
        const [items, total] = await this.repo.findAndCount({
            where,
            relations: ['creator', 'assignees'],
            skip: (page - 1) * limit,
            take: limit,
            order: { createdAt: 'DESC' },
        });
        return { items, total };
    }
    async create(data) {
        const task = this.repo.create(data);
        return this.repo.save(task);
    }
    async save(task) {
        return this.repo.save(task);
    }
    async delete(id) {
        const result = await this.repo.delete(id);
        return (result.affected ?? 0) > 0;
    }
};
exports.TaskRepository = TaskRepository;
exports.TaskRepository = TaskRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TaskRepository);
//# sourceMappingURL=task.repository.js.map