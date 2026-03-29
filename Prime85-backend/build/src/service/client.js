"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteById = exports.updateById = exports.create = exports.getById = exports.getAll = void 0;
const data_1 = require("../data");
const _handleDBError_1 = __importDefault(require("./_handleDBError"));
const getAll = async () => {
    return data_1.prisma.client.findMany();
};
exports.getAll = getAll;
const getById = async (id) => {
    const client = await data_1.prisma.client.findUnique({
        where: { id },
        include: {
            commissions: {
                select: {
                    id: true,
                    name: true,
                    type: true,
                    location: true,
                    description: true,
                },
            },
        },
    });
    if (!client) {
        throw new Error('there is no client with this id');
    }
    return client;
};
exports.getById = getById;
const create = async ({ name, email, phone_number, address, vat_number }) => {
    try {
        return await data_1.prisma.client.create({
            data: {
                name,
                email,
                phone_number,
                address,
                vat_number,
            },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.create = create;
const updateById = async (id, { name, email, phone_number, address, vat_number }) => {
    try {
        return await data_1.prisma.client.update({
            where: { id },
            data: {
                name,
                email,
                phone_number,
                address,
                vat_number,
            },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.updateById = updateById;
const deleteById = async (id) => {
    try {
        await data_1.prisma.client.delete({
            where: { id },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.deleteById = deleteById;
