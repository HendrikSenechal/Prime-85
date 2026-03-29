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
const commissionService = __importStar(require("../service/commission"));
const joi_1 = __importDefault(require("joi"));
const validation_1 = __importDefault(require("../core/validation"));
const auth_1 = require("../core/auth");
const getAllCommissions = async (ctx) => {
    const commissions = await commissionService.getAll();
    ctx.body = { items: commissions };
};
getAllCommissions.validationScheme = null;
const getCommissionById = async (ctx) => {
    ctx.body = await commissionService.getById(ctx.params.id);
};
getCommissionById.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
const createCommission = async (ctx) => {
    const newCommission = await commissionService.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = newCommission;
};
createCommission.validationScheme = {
    body: {
        name: joi_1.default.string(),
        description: joi_1.default.string(),
        type: joi_1.default.string(),
        location: joi_1.default.string(),
        clientId: joi_1.default.number().integer().positive(),
    },
};
const updateCommission = async (ctx) => {
    const updatedCommission = await commissionService.updateById(ctx.params.id, ctx.request.body);
    ctx.body = updatedCommission;
};
updateCommission.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    }, body: {
        name: joi_1.default.string(),
        description: joi_1.default.string(),
        type: joi_1.default.string(),
        location: joi_1.default.string(),
        clientId: joi_1.default.number().integer().positive(),
    },
};
const deleteCommission = async (ctx) => {
    await commissionService.deleteById(ctx.params.id);
    ctx.status = 204;
};
deleteCommission.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
exports.default = (parent) => {
    const router = new router_1.default({
        prefix: '/commissions',
    });
    router.get('/', auth_1.requireAuthentication, (0, validation_1.default)(getAllCommissions.validationScheme), getAllCommissions);
    router.get('/:id', auth_1.requireAuthentication, (0, validation_1.default)(getCommissionById.validationScheme), getCommissionById);
    router.post('/', auth_1.requireAuthentication, (0, validation_1.default)(createCommission.validationScheme), createCommission);
    router.put('/:id', auth_1.requireAuthentication, (0, validation_1.default)(updateCommission.validationScheme), updateCommission);
    router.delete('/:id', auth_1.requireAuthentication, (0, validation_1.default)(deleteCommission.validationScheme), deleteCommission);
    parent.use(router.routes())
        .use(router.allowedMethods());
};
