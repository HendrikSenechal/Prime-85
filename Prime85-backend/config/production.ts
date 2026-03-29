export default {
  cors: {
    origins: ['https://prime85-frontend.onrender.com'],
    maxAge: 3 * 60 * 60,
  },
  app: {
    frontEndUrl: 'https://prime85-frontend.onrender.com',
    baseUrl: 'https://prime85-backend.onrender.com',
  },
  auth: {
    jwt: { expirationInterval: 7 * 24 * 60 * 60 },
  },
};
