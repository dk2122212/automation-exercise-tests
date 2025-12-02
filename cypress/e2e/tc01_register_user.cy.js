// tc01_register_user.cy.js
describe('TC01 - Registrar Usuário', () => {
  it('Deve registrar usuário com sucesso', () => {

    const email = `test_${Date.now()}@mail.com`;

    cy.visit('/');
    cy.contains('Signup / Login').click();

    cy.get('input[data-qa="signup-name"]').type('Teste QA');
    cy.get('input[data-qa="signup-email"]').type(email);
    cy.get('button[data-qa="signup-button"]').click();

    // Agora o formulário deve carregar
    cy.get('#id_gender1', { timeout: 10000 }).should('be.visible').click();

    cy.get('input[data-qa="password"]').type('123456');
    cy.get('select[data-qa="days"]').select('10');
    cy.get('select[data-qa="months"]').select('May');
    cy.get('select[data-qa="years"]').select('1999');

    cy.get('input[data-qa="first_name"]').type('Teste');
    cy.get('input[data-qa="last_name"]').type('QA');
    cy.get('input[data-qa="address"]').type('Rua Teste 123');
    cy.get('input[data-qa="state"]').type('SP');
    cy.get('input[data-qa="city"]').type('São Paulo');
    cy.get('input[data-qa="zipcode"]').type('00000-000');
    cy.get('input[data-qa="mobile_number"]').type('11999999999');

    cy.get('button[data-qa="create-account"]').click();

    cy.contains('Account Created!').should('be.visible');
    cy.contains('Continue').click();
  });
});
