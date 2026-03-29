# Examenopdracht Front-end Web Development & Web Services

- Student: Hendrik Senechal
- Studentennummer: 202294055
- E-mailadres: <mailto:hendrik.senechal@student.hogent.be>

## Vereisten

Ik verwacht dat volgende software reeds geïnstalleerd is:
- [NodeJS](https://nodejs.org)
- [Yarn](https://yarnpkg.com)
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)

> Vul eventueel aan

## Front-end

## Instelling

Corepack aanzetten

```bash
corepack enable
```

Dependencies installeren

```bash
yarn install
```

Maak een `.env` met volgende credentials:

```dotenv
VITE_API_URL=http://localhost:9000/api
```

### Development

- Wees zeker dat `.env` bestaat
- Start de app met `yarn dev`. het draait normaal op <http://localhost:5137>.

## Test the app

Run de tests met `yarn test` and kies `E2E testing` in de Cypress window. het zal een browser openen waar u de testen kan bekijken

## Back-end

## Vereiseten

- [NodeJS v17 or higher](https://nodejs.org/)
- [Yarn](https://yarnpkg.com/)
- [MySQL v8](https://dev.mysql.com/downloads/windows/installer/8.0.html)
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/)

## Voor het starten of testren van dit project

maak een `.env` bestand met volgende credentials.
Vervolledig met je eigen variabelen etc.

```bash
NODE_ENV=development
DATABASE_URL=mysql://<USERNAME>:<PASSWORD>@localhost:3306/<DATABASE_NAME>
AUTH_JWT_SECRET=<YOUR-JWT-SECRET>
GOOGLE_CLIENT_ID=<YOUR-GOOGLE-CLIENT-ID>
GOOGLE_CLIENT_SECRET=<YOUR-GOOGLE-CLIENT-SECRET>
GOOGLE_CALLBACK_URL=<YOUR-GOOGLE-CALLBACK-URL>
```

## Opstarten

- Enable Corepack: `corepack enable`
- Dependencies installerem: `yarn`
- Wees zeker dat `.env` bestaat
- Migraties runnen: `yarn migrate:dev`
- Server opstraten: `yarn start:dev`

## Testen

- Enable Corepack: `corepack enable`
- Dependencies installerem: `yarn`
- Wees zeker date `.env.test` bestaat
- Migraties runnen: `yarn migrate:test`
- Run de tests: `yarn test`
- Run de tests met coverage: `yarn test:coverage`
  - dit maakt een coverage report in de `__tests__/coverage` folder.
  - Open `__tests__/coverage/lcov-report/index.html` in uw browser om het coverage report te zien.
