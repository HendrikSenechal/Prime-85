// src/core/passport.ts
import config from 'config';
import koaPassport from 'koa-passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as GoogleStrategy, type Profile } from 'passport-google-oauth20';
import { prisma } from '../data';
import { getLogger } from './logging';
import { verifyPassword } from './password';

const logger = getLogger();

const CLIENT_ID =
  (config.has('auth.google.clientId') && config.get<string>('auth.google.clientId')) ||
  process.env.GOOGLE_CLIENT_ID!;
const CLIENT_SECRET =
  (config.has('auth.google.clientSecret') && config.get<string>('auth.google.clientSecret')) ||
  process.env.GOOGLE_CLIENT_SECRET!;

// ✅ Minimal change: make sure default BASE_URL is the Render backend, not localhost
const BASE_URL =
  (config.has('app.baseUrl') && config.get<string>('app.baseUrl')) ||
  process.env.BASE_URL ||
  'https://prime85-backend.onrender.com';

const CALLBACK_URL = `${BASE_URL}/api/auth/google/callback`;

koaPassport.serializeUser((user: any, done) => done(null, user?.id));
koaPassport.deserializeUser((id: number, done) => done(null, { id }));

koaPassport.use(
  new LocalStrategy(
    { usernameField: 'email', passwordField: 'password', session: false },
    async (email, password, done) => {
      try {
        const normalizedEmail = email.toLowerCase();
        const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (!user) return done(null, false, { message: 'Invalid email or password' });

        const ok = await verifyPassword(password, user.password_hash);
        if (!ok) return done(null, false, { message: 'Invalid email or password' });

        return done(null, user);
      } catch (err) {
        logger.error(err);
        return done(err);
      }
    },
  ),
);

koaPassport.use(
  new GoogleStrategy(
    {
      clientID: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
      callbackURL: CALLBACK_URL, // ✅ points to Render backend
      scope: ['email', 'profile'],
    },
    async (_accessToken, _refreshToken, profile: Profile, done) => {
      try {
        const email = profile.emails?.[0]?.value?.toLowerCase();
        if (!email) return done(null, false, { message: 'Google account has no email.' });

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
          return done(null, false, { message: 'No account with this email. Please register first.' });
        }

        return done(null, { id: user.id, email: user.email, name: user.name });
      } catch (err) {
        logger.error(err);
        return done(err);
      }
    },
  ),
);

export default koaPassport;
