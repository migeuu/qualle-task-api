"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentUser = void 0;
exports.extractUserFromContext = extractUserFromContext;
const common_1 = require("@nestjs/common");
const graphql_1 = require("@nestjs/graphql");
function extractUserFromContext(_data, context) {
    const ctx = graphql_1.GqlExecutionContext.create(context);
    return ctx.getContext().req?.user;
}
exports.CurrentUser = (0, common_1.createParamDecorator)(extractUserFromContext);
//# sourceMappingURL=current-user.decorator.js.map