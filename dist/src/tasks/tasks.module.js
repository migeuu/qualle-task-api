"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const task_entity_1 = require("./domain/task.entity");
const user_entity_1 = require("../auth/domain/user.entity");
const task_repository_1 = require("./repositories/task.repository");
const create_task_use_case_1 = require("./use-cases/create-task.use-case");
const update_task_use_case_1 = require("./use-cases/update-task.use-case");
const delete_task_use_case_1 = require("./use-cases/delete-task.use-case");
const get_task_use_case_1 = require("./use-cases/get-task.use-case");
const list_tasks_use_case_1 = require("./use-cases/list-tasks.use-case");
const assign_task_use_case_1 = require("./use-cases/assign-task.use-case");
const tasks_resolver_1 = require("./tasks.resolver");
const auth_module_1 = require("../auth/auth.module");
let TasksModule = class TasksModule {
};
exports.TasksModule = TasksModule;
exports.TasksModule = TasksModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([task_entity_1.Task, user_entity_1.User]), auth_module_1.AuthModule],
        providers: [
            task_repository_1.TaskRepository,
            create_task_use_case_1.CreateTaskUseCase,
            update_task_use_case_1.UpdateTaskUseCase,
            delete_task_use_case_1.DeleteTaskUseCase,
            get_task_use_case_1.GetTaskUseCase,
            list_tasks_use_case_1.ListTasksUseCase,
            assign_task_use_case_1.AssignTaskUseCase,
            tasks_resolver_1.TasksResolver,
        ],
        exports: [task_repository_1.TaskRepository],
    })
], TasksModule);
//# sourceMappingURL=tasks.module.js.map