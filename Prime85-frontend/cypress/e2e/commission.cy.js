// cypress/e2e/transactions.cy.js
describe('Transactions list', () => {
  beforeEach(() => {
    cy.login('mirco.buyls@gmail.com', '123456789');
  });

  afterEach(() => {
    cy.logout();
  });
  
  it('should show the transactions', () => {
    cy.intercept(
      'GET',
      'http://localhost:9000/api/clients',
      { fixture: 'clients.json' },
    );

    cy.visit('http://localhost:5173/clients');
    cy.get('table tbody tr').first().within(() => {
      cy.get('[data-cy=client_name]').should('contain', 'Boucquez Events');
      cy.get('[data-cy=client_email]').should('contain', 'info@boucquezevents.be');
      cy.get('[data-cy=client_phone_number]').should('contain', '+32 476 32 54 86');
      cy.get('[data-cy=client_vat_number]').should('contain', '1325945459');
    });
  });

  it('should show a loading indicator for a very slow response', () => {
    cy.visit('http://localhost:5173/clients');
    cy.intercept(
      'http://localhost:9000/api/clients',
      (req) => {
        req.on('response', (res) => {
          res.setDelay(1000);
        });
      },
    ).as('slowResponse');
    cy.get('[data-cy=loader]').should('be.visible');
    cy.wait('@slowResponse');
    cy.get('[data-cy=loader]').should('not.exist');
  });
});
