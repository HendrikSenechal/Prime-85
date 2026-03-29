"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = __importDefault(require("config"));
const koa_passport_1 = __importDefault(require("koa-passport"));
const passport_local_1 = require("passport-local");
const passport_google_oauth20_1 = require("passport-google-oauth20");
const data_1 = require("../data");
const logging_1 = require("./logging");
const password_1 = require("./password");
const logger = (0, logging_1.getLogger)();
const CLIENT_ID = (config_1.default.has('auth.google.clientId') && config_1.default.get('auth.google.clientId')) ||
    process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = (config_1.default.has('auth.google.clientSecret') && config_1.default.get('auth.google.clientSecret')) ||
    process.env.GOOGLE_CLIENT_SECRET;
const BASE_URL = (config_1.default.has('app.baseUrl') && config_1.default.get('app.baseUrl')) ||
    process.env.BASE_URL ||
    'http://localhost:9000';
const CALLBACK_URL = `${BASE_URL}/api/auth/google/callback`;
koa_passport_1.default.serializeUser((user, done) => done(null, user?.id));
koa_passport_1.default.deserializeUser((id, done) => done(null, { id }));
koa_passport_1.default.use(new passport_local_1.Strategy({ usernameField: 'email', passwordField: 'password', session: false }, async (email, password, done) => {
    try {
        const normalizedEmail = email.toLowerCase();
        const user = await data_1.prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (!user)
            return done(null, false, { message: 'Invalid email or password' });
        const ok = await (0, password_1.verifyPassword)(password, user.password_hash);
        if (!ok)
            return done(null, false, { message: 'Invalid email or password' });
        return done(null, user);
    }
    catch (err) {
        logger.error(err);
        return done(err);
    }
}));
koa_passport_1.default.use(new passport_google_oauth20_1.Strategy({
    clientID: CLIENT_ID,
    clientSecret: CLIENT_SECRET,
    callbackURL: CALLBACK_URL,
    scope: ['email', 'profile'],
}, async (_accessToken, _refreshToken, profile, done) => {
    try {
        const email = profile.emails?.[0]?.value?.toLowerCase();
        if (!email)
            return done(null, false, { message: 'Google account has no email.' });
        const user = await data_1.prisma.user.findUnique({ where: { email } });
        if (!user) {
            return done(null, false, { message: 'No account with this email. Please register first.' });
        }
        return done(null, { id: user.id, email: user.email, name: user.name });
    }
    catch (err) {
        logger.error(err);
        return done(err);
    }
}));
exports.default = koa_passport_1.default;
