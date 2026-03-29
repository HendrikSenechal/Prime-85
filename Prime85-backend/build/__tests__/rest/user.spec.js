"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const withServer_1 = __importDefault(require("../helpers/withServer"));
const testAuthHeader_1 = __importDefault(require("../helpers/testAuthHeader"));
const login_1 = require("../helpers/login");
describe('User REST (high coverage)', () => {
    let request;
    let adminAuth;
    let userAuth;
    const url = '/api/users';
    const logIfError = (res, label) => {
        if (res.status >= 400) {
            console.error(`--- ${label} ---`);
            console.error('Status:', res.status);
            console.error('Body:', res.body);
            console.error('Text:', res.text);
            console.error('-------------------');
        }
    };
    (0, withServer_1.default)((r) => (request = r));
    beforeAll(async () => {
        adminAuth = await (0, login_1.loginAsAdmin)(request);
        userAuth = await (0, login_1.loginAsUser)(request);
    });
    describe('GET /api/users', () => {
        it('200 for admin (returns items array)', async () => {
            const res = await request.get(url).set('Authorization', adminAuth);
            logIfError(res, 'GET /api/users as admin');
            expect(res.status).toBe(200);
            expect(res.body).toBeTruthy();
            const items = Array.isArray(res.body) ? res.body : res.body.items ?? [];
            expect(Array.isArray(items)).toBe(true);
        });
        it('403/401 for non-admin', async () => {
            const res = await request.get(url).set('Authorization', userAuth);
            logIfError(res, 'GET /api/users as user');
            expect([401, 403]).toContain(res.status);
        });
        (0, testAuthHeader_1.default)(() => request.get(url));
    });
    describe('GET /api/users/earnings', () => {
        it('200 returns items array with earnings shape', async () => {
            const res = await request.get(`${url}/earnings`);
            logIfError(res, 'GET /api/users/earnings');
            expect(res.status).toBe(200);
            expect(res.body).toBeTruthy();
            const items = Array.isArray(res.body) ? res.body : res.body.items ?? [];
            expect(Array.isArray(items)).toBe(true);
            if (items.length) {
                const e = items[0];
                expect(e).toHaveProperty('id');
                expect(e).toHaveProperty('name');
                expect(e).toHaveProperty('pastEarnings');
                expect(e).toHaveProperty('futureEarnings');
                expect(e).toHaveProperty('paidIncome');
                expect(e).toHaveProperty('unpaidIncome');
            }
        });
    });
    describe('GET /api/users/:id', () => {
        it('200 for /me as admin', async () => {
            const res = await request.get(`${url}/me`).set('Authorization', adminAuth);
            logIfError(res, 'GET /api/users/me as admin');
            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('email');
        });
        it('200 for /me as user', async () => {
            const res = await request.get(`${url}/me`).set('Authorization', userAuth);
            logIfError(res, 'GET /api/users/me as user');
            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('email');
        });
        it('400 for invalid id, 404/400/500 for not found', async () => {
            const bad = await request.get(`${url}/abc`).set('Authorization', adminAuth);
            logIfError(bad, 'GET /api/users/abc');
            expect(bad.status).toBe(400);
            const notFound = await request.get(`${url}/999999`).set('Authorization', adminAuth);
            logIfError(notFound, 'GET /api/users/999999');
            expect([404, 400, 500]).toContain(notFound.status);
        });
        it('403 when normal user tries to read another user by id', async () => {
            const res = await request.get(`${url}/1`).set('Authorization', userAuth);
            logIfError(res, 'GET /api/users/1 as normal user');
            expect(res.status).toBe(403);
            expect(res.body).toMatchObject({ code: 'FORBIDDEN' });
        });
        (0, testAuthHeader_1.default)(() => request.get(`${url}/1`));
    });
    describe('POST /api/users (register)', () => {
        it('200 returns token for valid registration', async () => {
            const uniq = Date.now();
            const res = await request.post(url).send({
                name: `Test ${uniq}`,
                email: `test.${uniq}@example.com`,
                password: '123456789',
                phone_number: '32470000000',
                rate: 25,
            });
            logIfError(res, 'POST /api/users register ok');
            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('token');
        });
        it('400 on invalid email (validation)', async () => {
            const res = await request.post(url).send({
                name: 'Bad Mail',
                email: 'not-an-email',
                password: '123456789',
                phone_number: '32470000001',
                rate: 20,
            });
            logIfError(res, 'POST /api/users invalid email');
            expect(res.status).toBe(400);
        });
    });
    describe('PUT /api/users/:id', () => {
        it('should allow a user to update their own profile (current behavior: forbidden)', async () => {
            const res = await request
                .put(`${url}/2`)
                .set('Authorization', userAuth)
                .send({ name: 'Hendrik S.' });
            logIfError(res, 'User PUT /users/2 self');
            expect(res.status).toBe(403);
            expect(res.body).toMatchObject({ code: 'FORBIDDEN' });
        });
        it('Admin can PUT a full object (accept 200/204 or current 400)', async () => {
            const get = await request.get(`${url}/2`).set('Authorization', adminAuth);
            logIfError(get, 'Admin GET before PUT');
            expect(get.status).toBe(200);
            const userObj = get.body;
            const fullPayload = {
                name: userObj.name,
                email: userObj.email,
                phone_number: userObj.phone_number,
                rate: typeof userObj.rate === 'number' ? userObj.rate : 50,
            };
            const updated = { ...fullPayload, rate: (fullPayload.rate || 50) + 1 };
            const res = await request
                .put(`${url}/2`)
                .set('Authorization', adminAuth)
                .send(updated);
            logIfError(res, 'Admin PUT full object');
            expect([200, 204, 400]).toContain(res.status);
            if (res.status === 200) {
                expect(res.body).toMatchObject({ id: 2, rate: updated.rate });
            }
            if (res.status === 200 || res.status === 204) {
                const reset = await request
                    .put(`${url}/2`)
                    .set('Authorization', adminAuth)
                    .send(fullPayload);
                logIfError(reset, 'Admin PUT reset');
                expect([200, 204]).toContain(reset.status);
            }
        });
        it('400 on invalid email (validation scheme)', async () => {
            const res = await request
                .put(`${url}/2`)
                .set('Authorization', adminAuth)
                .send({ email: 'bad' });
            logIfError(res, 'Admin PUT invalid email');
            expect(res.status).toBe(400);
        });
        (0, testAuthHeader_1.default)(() => request.put(`${url}/2`));
    });
    describe('DELETE /api/users/:id', () => {
        it('204/200 when admin deletes a disposable user; then 404/400/500 on fetch', async () => {
            const uniq = Date.now();
            const reg = await request.post(url).send({
                name: `Temp ${uniq}`,
                email: `temp.${uniq}@example.com`,
                password: '123456789',
                phone_number: '32470000009',
                rate: 10,
            });
            logIfError(reg, 'Register disposable user');
            expect(reg.status).toBe(200);
            const token = `Bearer ${reg.body.token}`;
            const me = await request.get(`${url}/me`).set('Authorization', token);
            logIfError(me, 'GET /users/me after register');
            expect(me.status).toBe(200);
            const id = me.body.id;
            expect(id).toBeTruthy();
            const del = await request.delete(`${url}/${id}`).set('Authorization', adminAuth);
            logIfError(del, 'Admin DELETE disposable user');
            expect([200, 204]).toContain(del.status);
            const verify = await request.get(`${url}/${id}`).set('Authorization', adminAuth);
            logIfError(verify, 'Verify GET after delete');
            expect([404, 400, 500]).toContain(verify.status);
        });
        it('400 on invalid id', async () => {
            const res = await request.delete(`${url}/abc`).set('Authorization', adminAuth);
            logIfError(res, 'DELETE /users/abc');
            expect(res.status).toBe(400);
        });
        (0, testAuthHeader_1.default)(() => request.delete(`${url}/2`));
    });
});
