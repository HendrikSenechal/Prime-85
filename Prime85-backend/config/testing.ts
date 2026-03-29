export default {
  cors: {
    origins: ['http://localhost:5173'],
  },
  auth: {
    maxDelay: 0,
    jwt: {
      expirationInterval: 60*60,
      secret: '.u>.@sI}KSs6ttsJ09F(?K~QNGT9dpBE+~Nd?`ZBYA4tYYjFt7h#h?QIM5m2IkM',
    },
  },
};
