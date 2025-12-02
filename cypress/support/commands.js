Cypress.Commands.add('login', (email, password) => {
  cy.visit('/');
  cy.get('a[href="/login"]').click();
  cy.get('input[data-qa="login-email"]').type(email);
  cy.get('input[data-qa="login-password"]').type(password);
  cy.get('button[data-qa="login-button"]').click();
  cy.contains('Logged in as', { timeout: 10000 }).should('be.visible');
});

Cypress.Commands.add('register', (name, email, password) => {
  cy.visit('/');
  cy.get('a[href="/login"]').click();
  cy.get('input[data-qa="signup-name"]').type(name);
  cy.get('input[data-qa="signup-email"]').type(email);
  cy.get('button[data-qa="signup-button"]').click();

  cy.get('#id_gender1').click();
  cy.get('input[data-qa="password"]').type(password);
  cy.get('input[data-qa="first_name"]').type('John');
  cy.get('input[data-qa="last_name"]').type('Doe');
  cy.get('input[data-qa="address"]').type('Rua Teste 123');
  cy.get('input[data-qa="state"]').type('SP');
  cy.get('input[data-qa="city"]').type('São Paulo');
  cy.get('input[data-qa="zipcode"]').type('12345');
  cy.get('input[data-qa="mobile_number"]').type('11999999999');
  cy.get('button[data-qa="create-account"]').click();

  cy.contains('Account Created!').should('be.visible');
  cy.get('a[data-qa="continue-button"]').click();
  cy.contains('Logged in as').should('be.visible');
});
