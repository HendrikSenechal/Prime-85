"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteById = exports.updateById = exports.register = exports.getEarnings = exports.getById = exports.getAll = exports.checkRole = exports.checkAndParseSession = void 0;
const data_1 = require("../data");
const password_1 = require("../core/password");
const jwt_1 = require("../core/jwt");
const logging_1 = require("../core/logging");
const calculateEarnings_1 = require("../core/calculateEarnings");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const serviceError_1 = __importDefault(require("../core/serviceError"));
const roles_1 = __importDefault(require("../core/roles"));
const _handleDBError_1 = __importDefault(require("./_handleDBError"));
const makeExposedUser = ({ id, name, email, phone_number, rate }) => {
    return {
        id,
        name,
        email,
        phone_number,
        rate,
    };
};
const checkAndParseSession = async (authHeader) => {
    if (!authHeader) {
        throw serviceError_1.default.unauthorized('You need to be signed in');
    }
    if (!authHeader.startsWith('Bearer ')) {
        throw serviceError_1.default.unauthorized('Invalid authentication token');
    }
    const authToken = authHeader.substring(7);
    try {
        const { roles, sub } = await (0, jwt_1.verifyJWT)(authToken);
        return {
            userId: Number(sub),
            roles,
        };
    }
    catch (error) {
        (0, logging_1.getLogger)().error(error.message, { error });
        if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            throw serviceError_1.default.unauthorized('The token has expired');
        }
        else if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
            throw serviceError_1.default.unauthorized(`Invalid authentication token: ${error.message}`);
        }
        else {
            throw serviceError_1.default.unauthorized(error.message);
        }
    }
};
exports.checkAndParseSession = checkAndParseSession;
const checkRole = (role, roles) => {
    const hasPermission = roles.includes(role);
    if (!hasPermission) {
        throw serviceError_1.default.forbidden('You are not allowed to view this part of the application');
    }
};
exports.checkRole = checkRole;
const getAll = async () => {
    return data_1.prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            phone_number: true,
            rate: true,
        }
    });
};
exports.getAll = getAll;
const getById = async (id) => {
    const user = await data_1.prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
            phone_number: true,
            rate: true,
            roles: true,
            shoots: {
                select: {
                    id: true,
                    start: true,
                    end: true,
                    details: true,
                    status: true,
                    commission: {
                        select: {
                            id: true,
                            name: true,
                            client: {
                                select: {
                                    id: true,
                                    name: true,
                                },
                            },
                        },
                    },
                },
            },
        },
    });
    if (!user) {
        throw new Error('there is no user with this id');
    }
    return user;
};
exports.getById = getById;
const getEarnings = async () => {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const endOfYear = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
    const users = await data_1.prisma.user.findMany({
        select: {
            id: true,
            name: true,
            rate: true,
            shoots: {
                where: {
                    start: { gte: startOfYear },
                    end: { lte: endOfYear },
                },
                select: {
                    start: true,
                    end: true,
                    status: true,
                },
            },
        },
    });
    const isPaid = (s) => {
        const status = String(s?.status ?? '').trim().toLowerCase();
        return status === 'payed' || status === 'paid';
    };
    return users.map(({ id, name, rate, shoots }) => {
        const finished = shoots.filter((s) => s.end < now);
        const upcoming = shoots.filter((s) => s.end >= now);
        const pastEarnings = finished
            .reduce((sum, s) => sum + (0, calculateEarnings_1.calculateEarningShoot)(new Date(s.start), new Date(s.end), rate), 0);
        const futureEarnings = upcoming
            .reduce((sum, s) => sum + (0, calculateEarnings_1.calculateEarningShoot)(new Date(s.start), new Date(s.end), rate), 0);
        const paidIncome = finished
            .filter(isPaid)
            .reduce((sum, s) => sum + (0, calculateEarnings_1.calculateEarningShoot)(new Date(s.start), new Date(s.end), rate), 0);
        const unpaidIncome = finished
            .filter((s) => !isPaid(s))
            .reduce((sum, s) => sum + (0, calculateEarnings_1.calculateEarningShoot)(new Date(s.start), new Date(s.end), rate), 0);
        return { id, name, pastEarnings, futureEarnings, paidIncome, unpaidIncome };
    });
};
exports.getEarnings = getEarnings;
const register = async ({ name, email, password, phone_number, rate }) => {
    try {
        const passwordHash = await (0, password_1.hashPassword)(password);
        const user = await data_1.prisma.user.create({
            data: {
                name,
                email,
                password_hash: passwordHash,
                phone_number,
                roles: [roles_1.default.USER],
                rate,
            },
        });
        return (0, jwt_1.generateJWT)(user);
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.register = register;
const updateById = async (id, { name, email, phone_number, rate }) => {
    try {
        const user = await data_1.prisma.user.update({
            where: { id },
            data: {
                name,
                email,
                phone_number,
                rate,
            },
        });
        return makeExposedUser(user);
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.updateById = updateById;
const deleteById = async (id) => {
    try {
        await data_1.prisma.user.delete({
            where: { id },
        });
    }
    catch (error) {
        throw (0, _handleDBError_1.default)(error);
    }
};
exports.deleteById = deleteById;
