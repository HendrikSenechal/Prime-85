import supertest from 'supertest';
import createServer from '../../src/createServer';
import type { Server } from '../../src/createServer';
import { prisma } from '../../src/data';
import { hashPassword } from '../../src/core/password';
import PaymentStatus from '../../src/core//paymentStatus';
import Roles from '../../src/core/roles';

const data = {
  shoots: [
    {
      id: 1,
      start: new Date(2025, 8, 21, 20, 0),
      end: new Date(2025, 8, 22, 2, 0),
      details: 'Nacht van de jeugbeweging',
      status: PaymentStatus.PENDING,
      user_id: 1,
      commission_id: 1,
    },
    {
      id: 2,
      start: new Date(2025, 8, 29, 20, 0),
      end: new Date(2025, 8, 30, 2, 0),
      details: 'Nacht van de samba',
      status: PaymentStatus.DRAFT,
      user_id: 1,
      commission_id: 1,
    },
    {
      id: 3,
      start: new Date(2025, 9, 5, 20, 0),
      end: new Date(2025, 9, 6, 2, 0),
      details: 'Student kick-off party',
      status: PaymentStatus.PAYED,
      user_id: 1,
      commission_id: 1,
    },

    // Commission 2 (Wunderbar Nights)
    {
      id: 4,
      start: new Date(2025, 8, 15, 22, 0),
      end: new Date(2025, 8, 16, 2, 0),
      details: 'Wunderbar opening night',
      status: PaymentStatus.DRAFT,
      user_id: 1,
      commission_id: 2,
    },
    {
      id: 5,
      start: new Date(2025, 9, 10, 21, 0),
      end: new Date(2025, 9, 11, 2, 30),
      details: 'Retro Night',
      status: PaymentStatus.PENDING,
      user_id: 1,
      commission_id: 2,
    },
    {
      id: 6,
      start: new Date(2025, 9, 18, 20, 0),
      end: new Date(2025, 9, 19, 2, 0),
      details: '80s Party',
      status: PaymentStatus.PAYED,
      user_id: 1,
      commission_id: 2,
    },

    // Commission 3 (Overpoort open air)
    {
      id: 7,
      start: new Date(2025, 6, 20, 18, 0),
      end: new Date(2025, 6, 21, 1, 0),
      details: 'Overpoort Summer Bash',
      status: PaymentStatus.PENDING,
      user_id: 1,
      commission_id: 3,
    },
    {
      id: 8,
      start: new Date(2025, 7, 1, 18, 30),
      end: new Date(2025, 7, 2, 1, 0),
      details: 'Overpoort Open Air DJ Set',
      status: PaymentStatus.DRAFT,
      user_id: 1,
      commission_id: 3,
    },
    {
      id: 9,
      start: new Date(2025, 7, 22, 17, 0),
      end: new Date(2025, 7, 23, 0, 30),
      details: 'Overpoort End of Summer Party',
      status: PaymentStatus.PAYED,
      user_id: 1,
      commission_id: 3,
    },
  ],
  commissions: [
    {
      id: 1,
      name: 'Kofschip Nightlife',
      type: 'nightlife',
      location: '\'t Kofschip Gent',
      description: 'Nightlife photography commission at \'t Kofschip Gent, hosted by Boucquez Events.',
      client_id: 1,
    },
    {
      id: 2,
      name: 'Wunderbar Nights',
      type: 'nightlife',
      location: 'Wunderbar',
      description: 'Party and nightlife event at Wunderbar Gent for Boucquez Events.',
      client_id: 1,
    },
    {
      id: 3,
      name: 'Overpoort open air',
      type: 'festival',
      location: 'Overpoortstraat',
      description: 'Open air festival event of overpoort vzw',
      client_id: 1,
    },
  ],
  clients: [
    {
      id: 1,
      name: 'Boucquez Events',
      email: 'info@boucquezevents.be',
      phone_number: '32476325486',
      address: 'Overpoortstraat 96, 9000 Ghent',
      vat_number: '1325945453',
    },
  ],
};

export default function withServer(setAgent: (a: supertest.Agent) => void) {
  let server: Server;

  beforeAll(async () => {
    server = await createServer();

    // give tests an Agent instance
    const agent = supertest.agent(server.getApp().callback());
    setAgent(agent);

    // start clean (FK-safe order)
    await prisma.shoot.deleteMany();
    await prisma.commission.deleteMany();
    await prisma.user.deleteMany();
    await prisma.client.deleteMany();

    // seed
    const passwordHash = await hashPassword('123456789');

    await prisma.user.createMany({
      data: [
        {
          id: 1,
          name: 'Mirco Buyls',
          email: 'mirco.buyls@gmail.com',
          password_hash: passwordHash,
          phone_number: '32476248531', // unique
          roles: [Roles.ADMIN, Roles.USER],
          rate: 150,
        },
        {
          id: 2,
          name: 'Hendrik Senechal',
          email: 'hendrik.senechal@gmail.com',
          password_hash: passwordHash,
          phone_number: '32476248532', // unique (was duplicate before!)
          roles: [Roles.USER],
          rate: 50,
        },
      ],
      // optional extra guard:
      // skipDuplicates: true,
    });

    await prisma.client.createMany({ data: data.clients });
    await prisma.commission.createMany({ data: data.commissions });
    await prisma.shoot.createMany({ data: data.shoots });
  });

  afterAll(async () => {
    // clean up so next run starts fresh
    await prisma.shoot.deleteMany();
    await prisma.commission.deleteMany();
    await prisma.user.deleteMany();
    await prisma.client.deleteMany();

    await server.stop();
  });
}
