"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const koa_1 = __importDefault(require("koa"));
const logging_1 = require("./core/logging");
const app = new koa_1.default();
app.use(async (ctx) => {
    ctx.body = 'Hello world from TypeScript!';
});
app.listen(9000, () => {
    (0, logging_1.getLogger)().info('Server listening on http://127.0.0.1:9000');
});
