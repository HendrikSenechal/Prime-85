"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    port: 9000,
    log: {
        level: 'silly',
        disabled: false,
    },
    cors: {
        origins: ['http://localhost:5173'],
        maxAge: 3 * 60 * 60,
    },
    auth: {
        maxDelay: 5000,
        jwt: {
            audience: 'prime85.hsstudio.be',
            issuer: 'prime85.hsstudio.be',
            expirationInterval: 60 * 60,
            secret: '.u>.@sI}KSs6ttsJ09F(?K~QNGT9dpBE+~Nd?`ZBYA4tYYjFt7h#h?QIM5m2IkM',
        },
        argon: {
            hashLength: 32,
            timeCost: 6,
            memoryCost: 2 ** 17,
        },
    },
};
