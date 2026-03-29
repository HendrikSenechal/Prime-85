"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginAsAdmin = loginAsAdmin;
exports.loginAsUser = loginAsUser;
const data = {
    admin: 'mirco.buyls@gmail.com',
    user: 'hendrik.senechal@gmail.com',
};
async function loginWithEmail(agent, email) {
    const res = await agent.post('/api/sessions').send({ email, password: '123456789' });
    if (res.statusCode !== 200) {
        throw new Error(res.body?.message || 'Unknown error occurred');
    }
    return `Bearer ${res.body.token}`;
}
function loginAsAdmin(agent) {
    return loginWithEmail(agent, data.admin);
}
function loginAsUser(agent) {
    return loginWithEmail(agent, data.user);
}
