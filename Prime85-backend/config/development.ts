export default {
  cors: {
    origins: ['http://localhost:5173'],
  },
  app: {
    frontEndUrl: 'http://localhost:5173',
    baseUrl: 'http://localhost:9000',
  },
  auth: {
    jwt: {
      expirationInterval: 60*60,
      secret: '.u>.@sI}KSs6ttsJ09F(?K~QNGT9dpBE+~Nd?`ZBYA4tYYjFt7h#h?QIM5m2IkM',
    },
  },
};
