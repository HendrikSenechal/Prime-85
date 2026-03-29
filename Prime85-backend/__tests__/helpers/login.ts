// helpers/login.ts
import type supertest from 'supertest';

const data = {
  admin: 'mirco.buyls@gmail.com',
  user:  'hendrik.senechal@gmail.com',
};

async function loginWithEmail(agent: supertest.Agent, email: string): Promise<string> {
  const res = await agent.post('/api/sessions').send({ email, password: '123456789' });

  if (res.statusCode !== 200) {
    throw new Error(res.body?.message || 'Unknown error occurred');
  }
  return `Bearer ${res.body.token}`;
}

export function loginAsAdmin(agent: supertest.Agent): Promise<string> {
  return loginWithEmail(agent, data.admin);
}

export function loginAsUser(agent: supertest.Agent): Promise<string> {
  return loginWithEmail(agent, data.user);
}
