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
const clientService = __importStar(require("../service/client"));
const commissionService = __importStar(require("../service/commission"));
const joi_1 = __importDefault(require("joi"));
const validation_1 = __importDefault(require("../core/validation"));
const auth_1 = require("../core/auth");
const getAllClients = async (ctx) => {
    const clients = await clientService.getAll();
    ctx.body = { items: clients };
};
getAllClients.validationScheme = null;
const getClientById = async (ctx) => {
    ctx.body = await clientService.getById(ctx.params.id);
};
getClientById.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
const createClient = async (ctx) => {
    const newClient = await clientService.create(ctx.request.body);
    ctx.body = newClient;
};
createClient.validationScheme = {
    body: {
        name: joi_1.default.string(),
        email: joi_1.default.string().email(),
        phone_number: joi_1.default.string(),
        address: joi_1.default.string(),
        vat_number: joi_1.default.string(),
    },
};
const updateClient = async (ctx) => {
    const updatedClient = await clientService.updateById(ctx.params.id, ctx.request.body);
    ctx.body = updatedClient;
};
updateClient.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    }, body: {
        name: joi_1.default.string(),
        email: joi_1.default.string().email(),
        phone_number: joi_1.default.string(),
        address: joi_1.default.string(),
        vat_number: joi_1.default.string(),
    },
};
const deleteClient = async (ctx) => {
    await clientService.deleteById(ctx.params.id);
    ctx.status = 204;
};
deleteClient.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
const getCommissionsByClientId = async (ctx) => {
    const commissions = commissionService.getCommissionsByClientId(Number(ctx.params.id));
    ctx.body = {
        items: commissions,
    };
};
exports.default = (parent) => {
    const router = new router_1.default({ prefix: '/clients' });
    router.get('/', auth_1.requireAuthentication, (0, validation_1.default)(getAllClients.validationScheme), getAllClients);
    router.get('/:id', auth_1.requireAuthentication, (0, validation_1.default)(getClientById.validationScheme), getClientById);
    router.post('/', auth_1.requireAuthentication, (0, validation_1.default)(createClient.validationScheme), createClient);
    router.put('/:id', auth_1.requireAuthentication, (0, validation_1.default)(updateClient.validationScheme), updateClient);
    router.delete('/:id', auth_1.requireAuthentication, (0, validation_1.default)(deleteClient.validationScheme), deleteClient);
    router.get('/:id/commissions', auth_1.requireAuthentication, getCommissionsByClientId);
    parent.use(router.routes()).use(router.allowedMethods());
};
