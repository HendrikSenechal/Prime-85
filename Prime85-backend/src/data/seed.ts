// src/data/seed.ts
import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../core/password';
import PaymentStatus from '../core/paymentStatus';
import Roles from '../core/roles';

const prisma = new PrismaClient();

async function main() {
  await prisma.shoot.deleteMany({});
  await prisma.commission.deleteMany({});
  await prisma.client.deleteMany({});
  await prisma.user.deleteMany({});

  // Seed users
  // ==========
  const passwordHash = await hashPassword('123456789');
  await prisma.user.createMany({
    data: [
      {
        id: 1,
        name: 'Mirco Buyls',
        email: 'mirco.buyls@gmail.com',
        password_hash: passwordHash,
        phone_number: '32476248531',
        roles: [Roles.ADMIN, Roles.USER],
        rate: 150,
      },
      {
        id: 2,
        name: 'Hendrik Senechal',
        email: 'hendrik.senechal@gmail.com',
        password_hash: passwordHash,
        phone_number: '32478683011',
        roles: [Roles.USER],
        rate: 50,
      },
      {
        id: 3,
        name: 'Imano De Jaeger',
        email: 'imano.dejaeger@gmail.com',
        password_hash: passwordHash,
        phone_number: '32474658213',
        roles: [Roles.USER],
        rate: 100,
      },
    ],
  });

  // Seed clients
  // ===========
  await prisma.client.createMany({ 
    data: [
      { 
        id: 1,
        name: 'Boucquez Events',
        email: 'info@boucquezevents.be',
        phone_number: '32476325486',
        address: 'Overpoortstraat 96, 9000 Ghent',
        vat_number: '1325945453',
      },
      {
        id: 2,
        name: 'Gentse Feesten Organisatie',
        email: 'contact@gentsefeesten.be',
        phone_number: '3292654545',
        address: 'Korenmarkt 1, 9000 Ghent',
        vat_number: '0543221789',
      },
      {
        id: 3,
        name: 'Vooruit Gent',
        email: 'info@vooruit.be',
        phone_number: '3292672811',
        address: 'Sint-Pietersnieuwstraat 23, 9000 Ghent',
        vat_number: '1234567890',
      },
      {
        id: 4,
        name: 'Charlatan Club',
        email: 'info@charlatan.be',
        phone_number: '3292337770',
        address: 'Vlasmarkt 6, 9000 Ghent',
        vat_number: '0876543210',
      },
      {
        id: 5,
        name: 'NTGent',
        email: 'info@ntgent',
        phone_number: '3292684855',
        address: 'Sint-Baafsplein 17, 9000 Gent',
        vat_number: '2121434656',
      },
    ],
  });

  // Seed commissions
  // =================
  await prisma.commission.createMany({
    data: [
    // Bouckez Events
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
      // Gentse Feesten
      {
        id: 4,
        name: 'Gentse Feesten',
        type: 'festival',
        location: 'Vrijdagmarkt Gent',
        description: 'Festival shoot during Gentse Feesten on the Vrijdagmarkt.',
        client_id: 2,
      },
      {
        id: 5,
        name: 'Patersholfeesten',
        type: 'festival',
        location: 'Geldmunt 38, 9000 Gent',
        description: 'Festival shoot during Gentse Feesten at Patershol.',
        client_id: 2,
      },
      {
        id: 6,
        name: 'Gent Jazz Festival',
        type: 'festival',
        location: 'Bijlokesite',
        description: 'Festival shoot during Gentse Feesten on the Bijlokesite.',
        client_id: 2,
      },
      // De Vooruit
      {
        id: 7,
        name: 'Vooruit Concert Series',
        type: 'concert',
        location: 'Vooruit Gent',
        description: 'Live concert photography for De Vooruit events.',
        client_id: 3,
      },
      {
        id: 8,
        name: 'Film Festival Gent',
        type: 'event',
        location: 'Vooruit Gent',
        description: 'Event photography for the Gent Film Festival.',
        client_id: 3,
      },
      {
        id: 9,
        name: 'Vooruit Theatre Awards',
        type: 'event',
        location: 'Vooruit Gent',
        description: 'Event photography for the Vooruit Theatre Awards.',
        client_id: 3,
      },
      // Charlatan Gent
      {
        id: 10,
        name: 'Charlatan Nightlife',
        type: 'nightlife',
        location: 'Charlatan Gent',
        description: 'Nightlife party at Charlatan Gent.',
        client_id: 4,
      },
      {
        id: 11,
        name: 'Kamping Vlasmarkt',
        type: 'festival',
        location: 'VVlasmarkt Gent',
        description: 'Festival shoot during Gentse Feesten on the Vlasmarkt.',
        client_id: 4,
      },
      {
        id: 12,
        name: 'Charlatan Music Competition',
        type: 'concert',
        location: 'Charlatan Gent',
        description: 'Music Competition at Charlatan Gent.',
        client_id: 4,
      },
      //NT Gent
      {
        id: 13,
        name: 'Royal Dutch Theatre Performance',
        type: 'theatre',
        location: 'Royal Dutch Theatre',
        description: 'Theatre performance shoot at the Royal Dutch Theatre.',
        client_id: 5,
      },
      {
        id: 14,
        name: 'NTGent Concert Series',
        type: 'concert',
        location: 'Royal Dutch Theatre',
        description: 'Concert series by NTGent at the Royal Dutch Theatre.',
        client_id: 5,
      },
      {
        id: 15,
        name: 'NTGent Comedy series',
        type: 'theatre',
        location: 'Royal Dutch Theatre',
        description: 'Comedy series at the Royal Dutch Theatre.',
        client_id: 5,
      },
    ],
  });

  // Seed shoots
  // ===========

  await prisma.shoot.createMany({
    data: [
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
        user_id: 2,
        commission_id: 1,
      },
      {
        id: 3,
        start: new Date(2025, 9, 5, 20, 0),
        end: new Date(2025, 9, 6, 2, 0),
        details: 'Student kick-off party',
        status: PaymentStatus.PAYED,
        user_id: 3,
        commission_id: 1,
      },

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
        status: PaymentStatus.PAYED,
        user_id: 2,
        commission_id: 2,
      },
      {
        id: 6,
        start: new Date(2025, 9, 18, 20, 0),
        end: new Date(2025, 9, 19, 2, 0),
        details: '80s Party',
        status: PaymentStatus.PENDING,
        user_id: 3,
        commission_id: 2,
      },

      {
        id: 7,
        start: new Date(2025, 6, 20, 18, 0),
        end: new Date(2025, 6, 21, 1, 0),
        details: 'Overpoort Summer Bash',
        status: PaymentStatus.PAYED,
        user_id: 1,
        commission_id: 3,
      },
      {
        id: 8,
        start: new Date(2025, 7, 1, 18, 30),
        end: new Date(2025, 7, 2, 1, 0),
        details: 'Overpoort Open Air DJ Set',
        status: PaymentStatus.DRAFT,
        user_id: 2,
        commission_id: 3,
      },
      {
        id: 9,
        start: new Date(2025, 7, 22, 17, 0),
        end: new Date(2025, 7, 23, 0, 30),
        details: 'Overpoort End of Summer Party',
        status: PaymentStatus.PENDING,
        user_id: 3,
        commission_id: 3,
      },

      {
        id: 10,
        start: new Date(2025, 6, 14, 18, 0),
        end: new Date(2025, 6, 15, 1, 0),
        details: 'Gentse Feesten Opening Night',
        status: PaymentStatus.PENDING,
        user_id: 1,
        commission_id: 4,
      },
      {
        id: 11,
        start: new Date(2025, 6, 20, 19, 0),
        end: new Date(2025, 6, 21, 1, 30),
        details: 'Street Parade',
        status: PaymentStatus.DRAFT,
        user_id: 2,
        commission_id: 4,
      },
      {
        id: 12,
        start: new Date(2025, 6, 28, 20, 0),
        end: new Date(2025, 6, 29, 2, 0),
        details: 'Gentse Feesten Closing Night',
        status: PaymentStatus.PAYED,
        user_id: 3,
        commission_id: 4,
      },

      {
        id: 13,
        start: new Date(2025, 7, 8, 19, 0),
        end: new Date(2025, 7, 9, 1, 0),
        details: 'Patersholfeesten Kick-off',
        status: PaymentStatus.DRAFT,
        user_id: 1,
        commission_id: 5,
      },
      {
        id: 14,
        start: new Date(2025, 7, 9, 18, 0),
        end: new Date(2025, 7, 10, 0, 30),
        details: 'Patersholfeesten Main Stage',
        status: PaymentStatus.PAYED,
        user_id: 2,
        commission_id: 5,
      },
      {
        id: 15,
        start: new Date(2025, 7, 10, 20, 0),
        end: new Date(2025, 7, 11, 0, 0),
        details: 'Patersholfeesten Closing Night',
        status: PaymentStatus.PENDING,
        user_id: 3,
        commission_id: 5,
      },

      {
        id: 16,
        start: new Date(2025, 6, 16, 18, 0),
        end: new Date(2025, 6, 17, 0, 30),
        details: 'Gent Jazz Opening Concert',
        status: PaymentStatus.DRAFT,
        user_id: 1,
        commission_id: 6,
      },
      {
        id: 17,
        start: new Date(2025, 6, 18, 19, 0),
        end: new Date(2025, 6, 19, 0, 30),
        details: 'Jazz Night One',
        status: PaymentStatus.PENDING,
        user_id: 2,
        commission_id: 6,
      },
      {
        id: 18,
        start: new Date(2025, 6, 20, 20, 0),
        end: new Date(2025, 6, 21, 1, 0),
        details: 'Jazz Night Two',
        status: PaymentStatus.PAYED,
        user_id: 3,
        commission_id: 6,
      },

      {
        id: 19,
        start: new Date(2025, 7, 15, 19, 30),
        end: new Date(2025, 7, 15, 23, 45),
        details: 'Concert: STAKE Live @ Vooruit',
        status: PaymentStatus.PAYED,
        user_id: 1,
        commission_id: 7,
      },
      {
        id: 20,
        start: new Date(2025, 7, 22, 20, 0),
        end: new Date(2025, 7, 23, 0, 0),
        details: 'Concert: Whispering Sons',
        status: PaymentStatus.PENDING,
        user_id: 2,
        commission_id: 7,
      },
      {
        id: 21,
        start: new Date(2025, 7, 29, 19, 0),
        end: new Date(2025, 7, 29, 23, 0),
        details: 'Concert: Brutus Live',
        status: PaymentStatus.DRAFT,
        user_id: 3,
        commission_id: 7,
      },

      {
        id: 22,
        start: new Date(2025, 9, 10, 19, 0),
        end: new Date(2025, 9, 10, 23, 30),
        details: 'Film Festival Opening',
        status: PaymentStatus.PAYED,
        user_id: 1,
        commission_id: 8,
      },
      {
        id: 23,
        start: new Date(2025, 9, 12, 18, 0),
        end: new Date(2025, 9, 12, 22, 30),
        details: 'Film Festival Gala',
        status: PaymentStatus.PENDING,
        user_id: 2,
        commission_id: 8,
      },
      {
        id: 24,
        start: new Date(2025, 9, 17, 20, 0),
        end: new Date(2025, 9, 18, 0, 0),
        details: 'Film Festival Closing',
        status: PaymentStatus.DRAFT,
        user_id: 3,
        commission_id: 8,
      },

      {
        id: 25,
        start: new Date(2025, 10, 1, 18, 0),
        end: new Date(2025, 10, 1, 22, 0),
        details: 'Vooruit Theatre Awards Gala',
        status: PaymentStatus.PENDING,
        user_id: 1,
        commission_id: 9,
      },
      {
        id: 26,
        start: new Date(2025, 10, 2, 19, 0),
        end: new Date(2025, 10, 2, 23, 0),
        details: 'Theatre Awards Main Ceremony',
        status: PaymentStatus.PAYED,
        user_id: 2,
        commission_id: 9,
      },
      {
        id: 27,
        start: new Date(2025, 10, 3, 20, 0),
        end: new Date(2025, 10, 3, 23, 30),
        details: 'Afterparty Theatre Awards',
        status: PaymentStatus.DRAFT,
        user_id: 3,
        commission_id: 9,
      },

      {
        id: 28,
        start: new Date(2025, 8, 5, 22, 0),
        end: new Date(2025, 8, 6, 3, 30),
        details: 'Charlatan Nightlife Party',
        status: PaymentStatus.PAYED,
        user_id: 1,
        commission_id: 10,
      },
      {
        id: 29,
        start: new Date(2025, 8, 12, 22, 0),
        end: new Date(2025, 8, 13, 3, 30),
        details: 'Charlatan Student Night',
        status: PaymentStatus.DRAFT,
        user_id: 2,
        commission_id: 10,
      },
      {
        id: 30,
        start: new Date(2025, 8, 19, 22, 0),
        end: new Date(2025, 8, 20, 3, 30),
        details: 'Charlatan Afterparty',
        status: PaymentStatus.PENDING,
        user_id: 3,
        commission_id: 10,
      },

      {
        id: 31,
        start: new Date(2025, 6, 18, 19, 0),
        end: new Date(2025, 6, 19, 2, 0),
        details: 'Kamping Vlasmarkt Opening',
        status: PaymentStatus.PENDING,
        user_id: 1,
        commission_id: 11,
      },
      {
        id: 32,
        start: new Date(2025, 6, 19, 20, 0),
        end: new Date(2025, 6, 20, 2, 0),
        details: 'Kamping Vlasmarkt Main Stage',
        status: PaymentStatus.PAYED,
        user_id: 2,
        commission_id: 11,
      },
      {
        id: 33,
        start: new Date(2025, 6, 20, 19, 0),
        end: new Date(2025, 6, 21, 2, 0),
        details: 'Kamping Vlasmarkt Finale',
        status: PaymentStatus.DRAFT,
        user_id: 3,
        commission_id: 11,
      },

      {
        id: 34,
        start: new Date(2025, 9, 14, 20, 0),
        end: new Date(2025, 9, 15, 0, 0),
        details: 'Music Competition Quarter Finals',
        status: PaymentStatus.PAYED,
        user_id: 1,
        commission_id: 12,
      },
      {
        id: 35,
        start: new Date(2025, 9, 21, 20, 0),
        end: new Date(2025, 9, 22, 0, 0),
        details: 'Music Competition Semi Finals',
        status: PaymentStatus.PENDING,
        user_id: 2,
        commission_id: 12,
      },
      {
        id: 36,
        start: new Date(2025, 9, 28, 20, 0),
        end: new Date(2025, 9, 29, 0, 0),
        details: 'Music Competition Finals',
        status: PaymentStatus.DRAFT,
        user_id: 3,
        commission_id: 12,
      },

      {
        id: 37,
        start: new Date(2025, 9, 1, 19, 0),
        end: new Date(2025, 9, 1, 22, 30),
        details: 'Theatre performance: De Kleine Prins',
        status: PaymentStatus.PAYED,
        user_id: 1,
        commission_id: 13,
      },
      {
        id: 38,
        start: new Date(2025, 9, 8, 19, 30),
        end: new Date(2025, 9, 8, 22, 30),
        details: 'Theatre performance: Hamlet',
        status: PaymentStatus.PENDING,
        user_id: 2,
        commission_id: 13,
      },
      {
        id: 39,
        start: new Date(2025, 9, 15, 20, 0),
        end: new Date(2025, 9, 15, 23, 30),
        details: 'Theatre performance: Midsummer Night’s Dream',
        status: PaymentStatus.DRAFT,
        user_id: 3,
        commission_id: 13,
      },

      {
        id: 40,
        start: new Date(2025, 10, 5, 20, 0),
        end: new Date(2025, 10, 5, 22, 0),
        details: 'Concert: NTGent Philharmonic',
        status: PaymentStatus.PENDING,
        user_id: 1,
        commission_id: 14,
      },
      {
        id: 41,
        start: new Date(2025, 10, 12, 20, 0),
        end: new Date(2025, 10, 12, 23, 0),
        details: 'Concert: NTGent Jazz Collective',
        status: PaymentStatus.PAYED,
        user_id: 2,
        commission_id: 14,
      },
      {
        id: 42,
        start: new Date(2025, 10, 19, 20, 0),
        end: new Date(2025, 10, 19, 23, 0),
        details: 'Concert: NTGent Classical Night',
        status: PaymentStatus.DRAFT,
        user_id: 3,
        commission_id: 14,
      },

      {
        id: 43,
        start: new Date(2025, 11, 5, 19, 0),
        end: new Date(2025, 11, 5, 21, 30),
        details: 'Comedy Show: De Slimste Mens',
        status: PaymentStatus.DRAFT,
        user_id: 1,
        commission_id: 15,
      },
      {
        id: 44,
        start: new Date(2025, 11, 12, 19, 30),
        end: new Date(2025, 11, 12, 22, 0),
        details: 'Comedy Show: Stand-up Gent',
        status: PaymentStatus.PENDING,
        user_id: 2,
        commission_id: 15,
      },
      {
        id: 45,
        start: new Date(2025, 11, 19, 20, 0),
        end: new Date(2025, 11, 19, 22, 30),
        details: 'Comedy Show: NTGent Finale',
        status: PaymentStatus.PAYED,
        user_id: 3,
        commission_id: 15,
      },
    ],
  });
}
  
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
