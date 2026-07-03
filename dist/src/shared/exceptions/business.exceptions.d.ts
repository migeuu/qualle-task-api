import { HttpException } from '@nestjs/common';
export declare class EmailAlreadyInUseException extends HttpException {
    constructor();
}
export declare class InvalidCredentialsException extends HttpException {
    constructor();
}
export declare class UserNotFoundException extends HttpException {
    constructor();
}
export declare class TaskNotFoundException extends HttpException {
    constructor();
}
export declare class NotTaskOwnerException extends HttpException {
    constructor();
}
export declare class CommentNotFoundException extends HttpException {
    constructor();
}
