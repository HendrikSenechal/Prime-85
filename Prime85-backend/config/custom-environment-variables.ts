// config/custom-environment-variables.ts
export default {
  env: 'NODE_ENV',
  port: 'PORT',
  app: {
    baseUrl: 'BASE_URL',
    frontEndUrl: 'FRONTEND_URL',
  },
  auth: {
    jwt: {
      secret: 'AUTH_JWT_SECRET',
    },
    google: {
      clientId: 'GOOGLE_CLIENT_ID',
      clientSecret: 'GOOGLE_CLIENT_SECRET',
    },
  },
};
