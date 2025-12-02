describe('TC04 - Logout', () => {
  it('Deve deslogar com sucesso', () => {
    cy.login('testecypress123@gmail.com', '123456');
    cy.contains('Logout').click();
    cy.contains('Login to your account').should('be.visible');
  });
});
