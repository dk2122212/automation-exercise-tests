describe('TC03 - Login Incorreto', () => {
  it('Não deve logar com senha errada', () => {
    cy.visit('/');
    cy.get('a[href="/login"]').click();
    cy.get('input[data-qa="login-email"]').type('testecypress123@gmail.com');
    cy.get('input[data-qa="login-password"]').type('senhaerrada');
    cy.get('button[data-qa="login-button"]').click();
    cy.contains('Your email or password is incorrect!').should('be.visible');
  });
});
