"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SHOOTS = exports.COMMISSIONS = exports.CLIENTS = exports.USERS = void 0;
exports.USERS = [
    {
        id: 1,
        name: 'Hendrik Senechal',
    },
    {
        id: 5,
        name: 'Mirco Buyls',
    },
];
exports.CLIENTS = [
    {
        id: 1,
        name: 'Boucquez Events',
    },
    {
        id: 2,
        name: 'Gentse Feesten Organisatie',
    },
    {
        id: 3,
        name: 'Vooruit Gent',
    },
    {
        id: 4,
        name: 'Charlatan Club',
    },
    {
        id: 5,
        name: 'NTGent',
    },
];
exports.COMMISSIONS = [
    {
        id: 1,
        type: 'nightlife',
        location: '\'t Kofschip Gent',
        client: exports.CLIENTS[0],
    },
    {
        id: 1,
        type: 'nightlife',
        location: 'Wunderbar',
        client: exports.CLIENTS[0],
    },
    {
        id: 2,
        type: 'festival',
        location: 'Vrijdagmarkt Gent',
        client: exports.CLIENTS[1],
    },
    {
        id: 3,
        type: 'concert',
        location: 'Vooruit Gent',
        client: exports.CLIENTS[2],
    },
    {
        id: 4,
        type: 'nightlife',
        location: 'Charlatan Gent',
        client: exports.CLIENTS[3],
    },
    {
        id: 5,
        type: 'theatre',
        location: 'De Vooruit Gent',
        client: exports.CLIENTS[4],
    },
];
exports.SHOOTS = [
    {
        id: 1,
        start: '2025-09-21T20:00:00',
        end: '2025-09-22T02:00:00',
        details: 'Nacht van de jeugbeweging',
        status: 'payed',
        user: exports.USERS[0],
        commision: exports.COMMISSIONS[0],
    },
    {
        id: 1,
        start: '2025-09-29T20:00:00',
        end: '2025-09-30T02:00:00',
        details: 'Nacht van de samba',
        status: 'payed',
        user: exports.USERS[0],
        commision: exports.COMMISSIONS[0],
    },
    {
        id: 2,
        start: '2025-07-20T18:00:00',
        end: '2025-07-21T01:00:00',
        details: 'Gentse Feesten Opening Night',
        status: 'pending',
        user: exports.USERS[1],
        commision: exports.COMMISSIONS[1],
    },
    {
        id: 3,
        start: '2025-08-15T19:30:00',
        end: '2025-08-15T23:45:00',
        details: 'Concert: STAKE Live @ Vooruit',
        status: 'payed',
        user: exports.USERS[0],
        commision: exports.COMMISSIONS[2],
    },
    {
        id: 4,
        start: '2025-09-05T22:00:00',
        end: '2025-09-06T03:30:00',
        details: 'Charlatan Nightlife Party',
        status: 'pending',
        user: exports.USERS[0],
        commision: exports.COMMISSIONS[3],
    },
    {
        id: 5,
        start: '2025-10-01T19:00:00',
        end: '2025-10-01T22:30:00',
        details: 'Theatre performance: De Kleine Prins',
        status: 'payed',
        user: exports.USERS[1],
        commision: exports.COMMISSIONS[4],
    },
];
