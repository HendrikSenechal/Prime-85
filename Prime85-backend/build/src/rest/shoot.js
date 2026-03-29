"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = __importDefault(require("@koa/router"));
const shootService = __importStar(require("../service/shoot"));
const joi_1 = __importDefault(require("joi"));
const validation_1 = __importDefault(require("../core/validation"));
const auth_1 = require("../core/auth");
const getAllShoots = async (ctx) => {
    const shoots = await shootService.getAll();
    ctx.body = { items: shoots };
};
getAllShoots.validationScheme = null;
const getShootById = async (ctx) => {
    ctx.body = await shootService.getById(ctx.params.id);
};
getShootById.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
const createShoot = async (ctx) => {
    const newShoot = await shootService.create(ctx.request.body);
    ctx.body = newShoot;
};
createShoot.validationScheme = {
    body: {
        start: joi_1.default.date().iso(),
        end: joi_1.default.date().iso(),
        details: joi_1.default.string(),
        status: joi_1.default.string(),
        commissionId: joi_1.default.number().integer().positive(),
        userId: joi_1.default.number().integer().positive(),
    },
};
const updateShoot = async (ctx) => {
    const updatedShoot = await shootService.updateById(ctx.params.id, ctx.request.body);
    ctx.body = updatedShoot;
};
updateShoot.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    }, body: {
        start: joi_1.default.date().iso(),
        end: joi_1.default.date().iso(),
        details: joi_1.default.string(),
        status: joi_1.default.string(),
        commissionId: joi_1.default.number().integer().positive(),
        userId: joi_1.default.number().integer().positive(),
    },
};
const deleteShoot = async (ctx) => {
    await shootService.deleteById(ctx.params.id);
    ctx.status = 204;
};
deleteShoot.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
exports.default = (parent) => {
    const router = new router_1.default({
        prefix: '/shoots',
    });
    router.get('/', auth_1.requireAuthentication, (0, validation_1.default)(getAllShoots.validationScheme), getAllShoots);
    router.get('/:id', auth_1.requireAuthentication, (0, validation_1.default)(getShootById.validationScheme), getShootById);
    router.post('/', auth_1.requireAuthentication, (0, validation_1.default)(createShoot.validationScheme), createShoot);
    router.put('/:id', auth_1.requireAuthentication, (0, validation_1.default)(updateShoot.validationScheme), updateShoot);
    router.delete('/:id', auth_1.requireAuthentication, (0, validation_1.default)(deleteShoot.validationScheme), deleteShoot);
    parent.use(router.routes())
        .use(router.allowedMethods());
};
