"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteById = exports.updateById = exports.create = exports.getById = exports.getAll = void 0;
const data_1 = require("../data");
const _handleDBError_1 = __importDefault(require("./_handleDBError"));
const calculateEarnings_1 = require("../core/calculateEarnings");
const getAll = async () => {
    const shoots = await data_1.prisma.shoot.findMany({
        include: {
            commission: { include: { client: true } },
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone_number: true,
                    roles: true,
                    rate: true,
                },
            },
        },
    });
    return shoots.map((shoot) => {
        const start = shoot.start instanceof Date ? shoot.start : new Date(shoot.start);
        const end = shoot.end instanceof Date ? shoot.end : new Date(shoot.end);
        const rate = Number(shoot.user?.rate ?? 0);
        const hrs = (0, calculateEarnings_1.hoursWorkedShoot)(start, end);
        const earn = (0, calculateEarnings_1.calculateEarningShoot)(start, end, rate);
        return {
            ...shoot,
            calc: {
                hoursWorked: hrs,
                earnings: earn,
            },
        };
    });
};
exports.getAll = getAll;
const getById = async (id) => {
    const shoot = await data_1.prisma.shoot.findUnique({
        where: { id },
        include: {
            commission: { include: { client: true } },
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone_number: true,
                    roles: true,
                    rate: true,
                },
            },
        },
    });
    if (!shoot) {
        throw new Error('there is no shoot with this id');
    }
    const start = shoot.start instanceof Date ? shoot.start : new Date(shoot.start);
    const end = shoot.end instanceof Date ? shoot.end : new Date(shoot.end);
    const rate = Number(shoot.user?.rate ?? 0);
    const hrs = (0, calculateEarnings_1.hoursWorkedShoot)(start, end);
    const earn = (0, calculateEarnings_1.calculateEarningShoot)(start, end, rate);
    return {
        ...shoot,
        calc: {
            hoursWorked: hrs,
            earnings: earn,
        },
    };
};
exports.getById = getById;
const create = async ({ start, end, details, status, commissionId, userId }) => {
    try {
        return await data_1.prisma.shoot.create({
            data: {
                start,
                end,
                details,
                status,
                commission: { connect: { id: commissionId } },
                user: { connect: { id: userId } },
            },
            include: { commission: true, user: true },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.create = create;
const updateById = async (id, { start, end, details, status, commissionId, userId }) => {
    try {
        return await data_1.prisma.shoot.update({
            where: { id },
            data: {
                start,
                end,
                details,
                status,
                commission: { connect: { id: commissionId } },
                user: { connect: { id: userId } },
            },
            include: { commission: {
                    include: {
                        client: true,
                    }
                }, user: true },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.updateById = updateById;
const deleteById = async (id) => {
    try {
        await data_1.prisma.shoot.delete({
            where: { id },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.deleteById = deleteById;
