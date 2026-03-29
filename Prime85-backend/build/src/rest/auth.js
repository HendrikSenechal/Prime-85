"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = installAuthRoutes;
const router_1 = __importDefault(require("@koa/router"));
const config_1 = __importDefault(require("config"));
const passport_1 = __importDefault(require("../core/passport"));
const jwt_1 = require("../core/jwt");
const data_1 = require("../data");
const FRONTEND_URL = (config_1.default.has('app.frontEndUrl') && config_1.default.get('app.frontEndUrl')) ||
    process.env.FRONTEND_URL || 'http://localhost:5173';
function installAuthRoutes(parent) {
    const router = new router_1.default({ prefix: '/auth' });
    router.get('/google', passport_1.default.authenticate('google', {
        session: false,
        scope: ['profile', 'email'],
        prompt: 'select_account',
    }));
    router.get('/google/callback', passport_1.default.authenticate('google', {
        session: false,
        failureRedirect: `${FRONTEND_URL}/login?error=google`,
    }), async (ctx) => {
        const { email } = ctx.state.user;
        const dbUser = await data_1.prisma.user.findUnique({ where: { email } });
        if (!dbUser) {
            ctx.redirect(`${FRONTEND_URL}/login?error=nouser`);
            return;
        }
        const token = await (0, jwt_1.generateJWT)(dbUser);
        ctx.redirect(`${FRONTEND_URL}/oauth/callback?token=${encodeURIComponent(token)}`);
    });
    parent.use(router.routes()).use(router.allowedMethods());
}
