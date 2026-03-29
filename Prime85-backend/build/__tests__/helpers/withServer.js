"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = withServer;
const supertest_1 = __importDefault(require("supertest"));
const createServer_1 = __importDefault(require("../../src/createServer"));
const data_1 = require("../../src/data");
const password_1 = require("../../src/core/password");
const paymentStatus_1 = __importDefault(require("../../src/core//paymentStatus"));
const roles_1 = __importDefault(require("../../src/core/roles"));
const data = {
    shoots: [
        {
            id: 1,
            start: new Date(2025, 8, 21, 20, 0),
            end: new Date(2025, 8, 22, 2, 0),
            details: 'Nacht van de jeugbeweging',
            status: paymentStatus_1.default.PENDING,
            user_id: 1,
            commission_id: 1,
        },
        {
            id: 2,
            start: new Date(2025, 8, 29, 20, 0),
            end: new Date(2025, 8, 30, 2, 0),
            details: 'Nacht van de samba',
            status: paymentStatus_1.default.DRAFT,
            user_id: 1,
            commission_id: 1,
        },
        {
            id: 3,
            start: new Date(2025, 9, 5, 20, 0),
            end: new Date(2025, 9, 6, 2, 0),
            details: 'Student kick-off party',
            status: paymentStatus_1.default.PAYED,
            user_id: 1,
            commission_id: 1,
        },
        {
            id: 4,
            start: new Date(2025, 8, 15, 22, 0),
            end: new Date(2025, 8, 16, 2, 0),
            details: 'Wunderbar opening night',
            status: paymentStatus_1.default.DRAFT,
            user_id: 1,
            commission_id: 2,
        },
        {
            id: 5,
            start: new Date(2025, 9, 10, 21, 0),
            end: new Date(2025, 9, 11, 2, 30),
            details: 'Retro Night',
            status: paymentStatus_1.default.PENDING,
            user_id: 1,
            commission_id: 2,
        },
        {
            id: 6,
            start: new Date(2025, 9, 18, 20, 0),
            end: new Date(2025, 9, 19, 2, 0),
            details: '80s Party',
            status: paymentStatus_1.default.PAYED,
            user_id: 1,
            commission_id: 2,
        },
        {
            id: 7,
            start: new Date(2025, 6, 20, 18, 0),
            end: new Date(2025, 6, 21, 1, 0),
            details: 'Overpoort Summer Bash',
            status: paymentStatus_1.default.PENDING,
            user_id: 1,
            commission_id: 3,
        },
        {
            id: 8,
            start: new Date(2025, 7, 1, 18, 30),
            end: new Date(2025, 7, 2, 1, 0),
            details: 'Overpoort Open Air DJ Set',
            status: paymentStatus_1.default.DRAFT,
            user_id: 1,
            commission_id: 3,
        },
        {
            id: 9,
            start: new Date(2025, 7, 22, 17, 0),
            end: new Date(2025, 7, 23, 0, 30),
            details: 'Overpoort End of Summer Party',
            status: paymentStatus_1.default.PAYED,
            user_id: 1,
            commission_id: 3,
        },
    ],
    commissions: [
        {
            id: 1,
            name: 'Kofschip Nightlife',
            type: 'nightlife',
            location: '\'t Kofschip Gent',
            description: 'Nightlife photography commission at \'t Kofschip Gent, hosted by Boucquez Events.',
            client_id: 1,
        },
        {
            id: 2,
            name: 'Wunderbar Nights',
            type: 'nightlife',
            location: 'Wunderbar',
            description: 'Party and nightlife event at Wunderbar Gent for Boucquez Events.',
            client_id: 1,
        },
        {
            id: 3,
            name: 'Overpoort open air',
            type: 'festival',
            location: 'Overpoortstraat',
            description: 'Open air festival event of overpoort vzw',
            client_id: 1,
        },
    ],
    clients: [
        {
            id: 1,
            name: 'Boucquez Events',
            email: 'info@boucquezevents.be',
            phone_number: '32476325486',
            address: 'Overpoortstraat 96, 9000 Ghent',
            vat_number: '1325945453',
        },
    ],
};
function withServer(setAgent) {
    let server;
    beforeAll(async () => {
        server = await (0, createServer_1.default)();
        const agent = supertest_1.default.agent(server.getApp().callback());
        setAgent(agent);
        await data_1.prisma.shoot.deleteMany();
        await data_1.prisma.commission.deleteMany();
        await data_1.prisma.user.deleteMany();
        await data_1.prisma.client.deleteMany();
        const passwordHash = await (0, password_1.hashPassword)('123456789');
        await data_1.prisma.user.createMany({
            data: [
                {
                    id: 1,
                    name: 'Mirco Buyls',
                    email: 'mirco.buyls@gmail.com',
                    password_hash: passwordHash,
                    phone_number: '32476248531',
                    roles: [roles_1.default.ADMIN, roles_1.default.USER],
                    rate: 150,
                },
                {
                    id: 2,
                    name: 'Hendrik Senechal',
                    email: 'hendrik.senechal@gmail.com',
                    password_hash: passwordHash,
                    phone_number: '32476248532',
                    roles: [roles_1.default.USER],
                    rate: 50,
                },
            ],
        });
        await data_1.prisma.client.createMany({ data: data.clients });
        await data_1.prisma.commission.createMany({ data: data.commissions });
        await data_1.prisma.shoot.createMany({ data: data.shoots });
    });
    afterAll(async () => {
        await data_1.prisma.shoot.deleteMany();
        await data_1.prisma.commission.deleteMany();
        await data_1.prisma.user.deleteMany();
        await data_1.prisma.client.deleteMany();
        await server.stop();
    });
}
