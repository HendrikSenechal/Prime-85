"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const login_1 = require("../helpers/login");
const withServer_1 = __importDefault(require("../helpers/withServer"));
const testAuthHeader_1 = __importDefault(require("../helpers/testAuthHeader"));
describe('Commission', () => {
    let request;
    let authHeader;
    (0, withServer_1.default)((r) => (request = r));
    beforeAll(async () => {
        authHeader = await (0, login_1.loginAsAdmin)(request);
    });
    const url = '/api/commissions';
    describe('GET /api/commissions', () => {
        it('should 200 and return all commissions', async () => {
            const response = await request.get(url).set('Authorization', authHeader);
            expect(response.status).toBe(200);
            expect(response.body.items.length).toBe(3);
            expect(response.body.items).toEqual(expect.arrayContaining([
                expect.objectContaining({
                    id: 1,
                    name: 'Kofschip Nightlife',
                    type: 'nightlife',
                    location: '\'t Kofschip Gent',
                    description: 'Nightlife photography commission at \'t Kofschip Gent, hosted by Boucquez Events.',
                    client: {
                        id: 1,
                        name: 'Boucquez Events',
                        email: 'info@boucquezevents.be',
                        phone_number: '32476325486',
                        address: 'Overpoortstraat 96, 9000 Ghent',
                        vat_number: '1325945453',
                    },
                }),
                expect.objectContaining({
                    id: 2,
                    name: 'Wunderbar Nights',
                    type: 'nightlife',
                    location: 'Wunderbar',
                    description: 'Party and nightlife event at Wunderbar Gent for Boucquez Events.',
                    client: {
                        id: 1,
                        name: 'Boucquez Events',
                        email: 'info@boucquezevents.be',
                        phone_number: '32476325486',
                        address: 'Overpoortstraat 96, 9000 Ghent',
                        vat_number: '1325945453',
                    },
                }),
                expect.objectContaining({
                    id: 3,
                    name: 'Overpoort open air',
                    type: 'festival',
                    location: 'Overpoortstraat',
                    description: 'Open air festival event of overpoort vzw',
                    client: {
                        id: 1,
                        name: 'Boucquez Events',
                        email: 'info@boucquezevents.be',
                        phone_number: '32476325486',
                        address: 'Overpoortstraat 96, 9000 Ghent',
                        vat_number: '1325945453',
                    },
                }),
            ]));
        });
        (0, testAuthHeader_1.default)(() => request.get(url));
    });
    describe('POST /api/commissions', () => {
        const comissionsToDelete = [];
        it('should 201 and return created commission', async () => {
            const uniqueName = `test-${Date.now()}`;
            const response = await request
                .post(url)
                .set('Authorization', authHeader)
                .send({
                name: uniqueName,
                type: 'test',
                location: 'test',
                description: 'test',
                clientId: 1,
            });
            comissionsToDelete.push(response.body.id);
            expect(response.status).toBe(201);
            expect(response.body.id).toBeTruthy();
            expect(response.body.name).toBe(uniqueName);
            expect(response.body.type).toBe('test');
            expect(response.body.location).toBe('test');
            expect(response.body.description).toBe('test');
            expect(response.body.client).toEqual({
                id: 1,
                name: 'Boucquez Events',
                email: 'info@boucquezevents.be',
                phone_number: '32476325486',
                address: 'Overpoortstraat 96, 9000 Ghent',
                vat_number: '1325945453',
            });
        });
    });
});
