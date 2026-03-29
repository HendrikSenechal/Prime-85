// cypress/e2e/addTransaction.cy.js
describe('Add and remove transaction', () => {
  beforeEach(() => {
    cy.login('mirco.buyls@gmail.com', '123456789');
  });

  afterEach(() => {
    cy.logout();
  });

  it('should add a client', () => {
    cy.visit('http://localhost:5173/clients/add');

    cy.get('[data-cy=name_input]').type('Ana-Laura Castelijn');
    cy.get('[data-cy=email_input]').type('analaura.castelijn@gmail.com');
    cy.get('[data-cy=phone_number_input]').type('+32456548563');
    cy.get('[data-cy=address_input]').type('Oude Gentweg 3, 9880 Aalter');
    cy.get('[data-cy=vat_number]').type('5486326845');

    cy.get('[data-cy=submit_client]').click();

    cy.visit('http://localhost:5173/clients');
    cy.get('table tbody tr').first().within(() => {
      cy.get('[data-cy=client_name]').should('contain', 'Ana-Laura Castelijn');
      cy.get('[data-cy=client_email]').should('contain', 'analaura.castelijn@gmail.com');
      cy.get('[data-cy=client_phone_number]').should('contain', '+32 456 54 85 63');
      cy.get('[data-cy=client_vat_number]').should('contain', '5486326845');
    });

  });

  it('should remove the transaction', () => {
    cy.visit('http://localhost:5173/clients');
    cy.get('[data-cy=client_name]').eq(0).click();
    cy.get('[data-cy=remove_btn]').click();
    cy.visit('http://localhost:5173/clients');
    cy.get('table tbody tr').should('have.length', 6);
  });
});
