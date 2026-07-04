import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export function extractUserFromContext(
  _data: unknown,
  context: ExecutionContext,
): unknown {
  const ctx = GqlExecutionContext.create(context);
  return ctx.getContext().req?.user;
}

export const CurrentUser = createParamDecorator(extractUserFromContext);
