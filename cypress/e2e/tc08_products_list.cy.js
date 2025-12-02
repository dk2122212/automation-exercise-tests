describe('TC08 - Listar Produtos', () => {
  it('Deve exibir lista de produtos', () => {
    cy.visit('/products');
    cy.get('.features_items .col-sm-4').should('have.length.at.least', 1);
  });
});
