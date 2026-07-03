"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("vitest/config");
const path_1 = require("path");
exports.default = (0, config_1.defineConfig)({
    test: {
        environment: 'node',
        globals: true,
        include: ['src/**/*.spec.ts'],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'lcov'],
            include: ['src/**/*.ts'],
            exclude: ['src/**/*.spec.ts', 'src/**/__tests__/**', 'src/main.ts'],
        },
    },
    resolve: {
        alias: {
            '@': (0, path_1.resolve)(__dirname, 'src'),
        },
    },
});
//# sourceMappingURL=vitest.config.js.map