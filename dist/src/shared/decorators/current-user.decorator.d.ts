import { ExecutionContext } from '@nestjs/common';
export declare function extractUserFromContext(_data: unknown, context: ExecutionContext): unknown;
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
