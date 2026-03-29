"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCommissionsByClientId = exports.deleteById = exports.updateById = exports.create = exports.getById = exports.getAll = void 0;
const calculateEarnings_1 = require("../core/calculateEarnings");
const data_1 = require("../data");
const serviceError_1 = __importDefault(require("../core/serviceError"));
const _handleDBError_1 = __importDefault(require("./_handleDBError"));
const getAll = async () => {
    return data_1.prisma.commission.findMany({
        select: {
            id: true,
            name: true,
            type: true,
            location: true,
            description: true,
            client: true,
            _count: {
                select: { shoots: true },
            },
        },
    });
};
exports.getAll = getAll;
const getById = async (id) => {
    const commission = await data_1.prisma.commission.findUnique({
        where: { id },
        include: {
            client: true,
            shoots: {
                select: {
                    id: true,
                    start: true,
                    end: true,
                    details: true,
                    status: true,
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
            },
        },
    });
    if (!commission) {
        throw serviceError_1.default.notFound('No commission exists with this id');
    }
    const shootsWithCalc = commission.shoots.map((s) => {
        const start = s.start instanceof Date ? s.start : new Date(s.start);
        const end = s.end instanceof Date ? s.end : new Date(s.end);
        const rate = Number(s.user?.rate ?? 0);
        return {
            ...s,
            calc: {
                hoursWorked: (0, calculateEarnings_1.hoursWorkedShoot)(start, end),
                earnings: (0, calculateEarnings_1.calculateEarningShoot)(start, end, rate),
            },
        };
    });
    return {
        ...commission,
        shoots: shootsWithCalc,
    };
};
exports.getById = getById;
const create = async ({ name, description, type, location, clientId }) => {
    try {
        const commission = await data_1.prisma.commission.create({
            data: {
                name,
                description,
                type,
                location,
                client: { connect: { id: clientId } },
            },
            include: { client: true },
        });
        return commission;
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.create = create;
const updateById = async (id, { name, description, type, location, clientId }) => {
    try {
        return await data_1.prisma.commission.update({
            where: { id },
            data: {
                name,
                description,
                type,
                location,
                client: { connect: { id: clientId } },
            },
            include: { client: true },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.updateById = updateById;
const deleteById = async (id) => {
    try {
        await data_1.prisma.commission.delete({
            where: { id },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.deleteById = deleteById;
const getCommissionsByClientId = async (client_id) => {
    const commissions = await data_1.prisma.commission.findMany({
        where: { client_id },
        include: {
            client: true,
            shoots: {
                select: {
                    id: true,
                    start: true,
                    end: true,
                    details: true,
                    status: true,
                },
            },
        },
    });
    return commissions;
};
exports.getCommissionsByClientId = getCommissionsByClientId;
