"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentNotFoundException = exports.NotTaskOwnerException = exports.TaskNotFoundException = exports.UserNotFoundException = exports.InvalidCredentialsException = exports.EmailAlreadyInUseException = void 0;
const common_1 = require("@nestjs/common");
class EmailAlreadyInUseException extends common_1.HttpException {
    constructor() {
        super('Email already in use', common_1.HttpStatus.CONFLICT);
    }
}
exports.EmailAlreadyInUseException = EmailAlreadyInUseException;
class InvalidCredentialsException extends common_1.HttpException {
    constructor() {
        super('Invalid credentials', common_1.HttpStatus.UNAUTHORIZED);
    }
}
exports.InvalidCredentialsException = InvalidCredentialsException;
class UserNotFoundException extends common_1.HttpException {
    constructor() {
        super('User not found', common_1.HttpStatus.NOT_FOUND);
    }
}
exports.UserNotFoundException = UserNotFoundException;
class TaskNotFoundException extends common_1.HttpException {
    constructor() {
        super('Task not found', common_1.HttpStatus.NOT_FOUND);
    }
}
exports.TaskNotFoundException = TaskNotFoundException;
class NotTaskOwnerException extends common_1.HttpException {
    constructor() {
        super('You are not the owner of this task', common_1.HttpStatus.FORBIDDEN);
    }
}
exports.NotTaskOwnerException = NotTaskOwnerException;
class CommentNotFoundException extends common_1.HttpException {
    constructor() {
        super('Comment not found', common_1.HttpStatus.NOT_FOUND);
    }
}
exports.CommentNotFoundException = CommentNotFoundException;
//# sourceMappingURL=business.exceptions.js.map