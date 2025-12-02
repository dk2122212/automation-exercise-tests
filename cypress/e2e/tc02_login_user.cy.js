describe('TC02 - Login Usuário', () => {
  it('Deve logar com credenciais válidas', () => {
    cy.login('testecypress123@gmail.com', '123456');
  });
});
