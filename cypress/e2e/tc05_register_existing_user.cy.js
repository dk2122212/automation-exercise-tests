describe('TC05 - Registrar usuário já existente', () => {
  it('Deve mostrar erro ao registrar email já usado', () => {
    cy.visit('/');
    cy.get('a[href="/login"]').click();
    cy.get('input[data-qa="signup-name"]').type('Teste');
    cy.get('input[data-qa="signup-email"]').type('testecypress123@gmail.com');
    cy.get('button[data-qa="signup-button"]').click();
    cy.contains('Email Address already exist!').should('be.visible');
  });
});
