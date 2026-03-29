"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = __importDefault(require("@koa/router"));
const health_1 = __importDefault(require("./health"));
const commission_1 = __importDefault(require("./commission"));
const client_1 = __importDefault(require("./client"));
const user_1 = __importDefault(require("./user"));
const shoot_1 = __importDefault(require("./shoot"));
const session_1 = __importDefault(require("./session"));
const auth_1 = __importDefault(require("./auth"));
exports.default = (app) => {
    const router = new router_1.default({
        prefix: '/api',
    });
    (0, health_1.default)(router);
    (0, commission_1.default)(router);
    (0, client_1.default)(router);
    (0, user_1.default)(router);
    (0, shoot_1.default)(router);
    (0, session_1.default)(router);
    (0, auth_1.default)(router);
    app.use(router.routes())
        .use(router.allowedMethods());
};
