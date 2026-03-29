"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = installSessionRoutes;
const router_1 = __importDefault(require("@koa/router"));
const validation_1 = __importDefault(require("../core/validation"));
const joi_1 = __importDefault(require("joi"));
const auth_1 = require("../core/auth");
const passport_1 = __importDefault(require("../core/passport"));
const jwt_1 = require("../core/jwt");
const login = async (ctx) => {
    const user = ctx.state.user;
    const token = await (0, jwt_1.generateJWT)(user);
    ctx.status = 200;
    ctx.body = { token };
};
login.validationscheme = {
    body: {
        email: joi_1.default.string().email(),
        password: joi_1.default.string(),
    },
};
function installSessionRoutes(parent) {
    const router = new router_1.default({ prefix: '/sessions' });
    router.post('/', auth_1.authDelay, (0, validation_1.default)(login.validationscheme), passport_1.default.authenticate('local', { session: false }), login);
    parent.use(router.routes()).use(router.allowedMethods());
}
;
