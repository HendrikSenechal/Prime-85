// __tests__/rest/user.service-branches.spec.ts
import type supertest from 'supertest';
import withServer from '../helpers/withServer';
import { loginAsAdmin, loginAsUser } from '../helpers/login';
import testAuthHeader from '../helpers/testAuthHeader';

describe('User REST (service branch targets)', () => {
  let request: supertest.Agent;
  let adminAuth: string;
  let userAuth: string;
  const url = '/api/users';

  const logIfError = (res: supertest.Response, label: string) => {
    if (res.status >= 400) {
      // eslint-disable-next-line no-console
      console.error(`--- ${label} ---`);
      // eslint-disable-next-line no-console
      console.error('Status:', res.status);
      // eslint-disable-next-line no-console
      console.error('Body:', res.body);
      // eslint-disable-next-line no-console
      console.error('Text:', res.text);
      // eslint-disable-next-line no-console
      console.error('-------------------');
    }
  };

  withServer((r) => (request = r));

  beforeAll(async () => {
    adminAuth = await loginAsAdmin(request);
    userAuth = await loginAsUser(request);
  });

  describe('Conflicts & validation', () => {
    it('POST /users with existing email -> 409/400', async () => {
      const res = await request.post(url).send({
        name: 'Duplicate Email',
        email: 'mirco.buyls@gmail.com',
        password: '123456789',
        phone_number: '32470000000',
        rate: 10,
      });
      logIfError(res, 'POST duplicate email');
      expect([409, 400]).toContain(res.status);
    });

    it('PUT /users/2 set duplicate email -> 409/400', async () => {
      // fetch full object to satisfy PUT validator
      const get = await request.get(`${url}/2`).set('Authorization', adminAuth);
      logIfError(get, 'GET user 2 before conflict PUT');
      expect(get.status).toBe(200);
      const user = get.body;

      const payload = {
        name: user.name,
        email: 'mirco.buyls@gmail.com', // existing email -> conflict
        phone_number: user.phone_number,
        rate: typeof user.rate === 'number' ? user.rate : 50,
      };

      const res = await request.put(`${url}/2`).set('Authorization', adminAuth).send(payload);
      logIfError(res, 'PUT duplicate email');
      expect([409, 400]).toContain(res.status);
    });

    it('PUT /users/2 invalid email -> 400', async () => {
      const get = await request.get(`${url}/2`).set('Authorization', adminAuth);
      expect(get.status).toBe(200);
      const user = get.body;

      const payload = {
        name: user.name,
        email: 'not-an-email',
        phone_number: user.phone_number,
        rate: typeof user.rate === 'number' ? user.rate : 50,
      };

      const res = await request.put(`${url}/2`).set('Authorization', adminAuth).send(payload);
      logIfError(res, 'PUT invalid email');
      expect(res.status).toBe(400);
    });

    it('PUT /users/2 partial payload -> 400 (PUT requires full object)', async () => {
      const res = await request.put(`${url}/2`).set('Authorization', adminAuth).send({ rate: 77 });
      logIfError(res, 'PUT partial');
      expect(res.status).toBe(400);
    });
  });

  describe('Not found (service maps to 404/400/500)', () => {
    it('GET /users/999999 -> 404/400/500', async () => {
      const res = await request.get(`${url}/999999`).set('Authorization', adminAuth);
      logIfError(res, 'GET 999999');
      expect([404, 400, 500]).toContain(res.status);
    });

    it('PUT /users/999999 full payload -> 404/400/500', async () => {
      // build a valid full payload
      const get = await request.get(`${url}/2`).set('Authorization', adminAuth);
      expect(get.status).toBe(200);
      const base = get.body;
      const payload = {
        name: base.name,
        email: `ghost${Date.now()}@example.com`,
        phone_number: base.phone_number || '32470000055',
        rate: typeof base.rate === 'number' ? base.rate : 50,
      };
      const res = await request.put(`${url}/999999`).set('Authorization', adminAuth).send(payload);
      logIfError(res, 'PUT 999999');
      expect([404, 400, 500]).toContain(res.status);
    });

    it('DELETE /users/999999 -> 404/400', async () => {
      const res = await request.delete(`${url}/999999`).set('Authorization', adminAuth);
      logIfError(res, 'DELETE 999999');
      expect([404, 400]).toContain(res.status);
    });
  });

  describe('Authorization guard branches', () => {
    it('DELETE /users/1 as normal user -> 403', async () => {
      const res = await request.delete(`${url}/1`).set('Authorization', userAuth);
      logIfError(res, 'DELETE /users/1 as user');
      expect(res.status).toBe(403);
    });

    it('Missing token on protected route -> 401/403', async () => {
      const res = await request.put(`${url}/2`).send({ name: 'X' });
      logIfError(res, 'PUT without token');
      expect([401, 403]).toContain(res.status);
    });

    testAuthHeader(() => request.get(`${url}/1`));
  });
});
