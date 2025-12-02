describe('TC09 - Buscar Produto', () => {
  it('Deve buscar produto existente', () => {
    cy.visit('/products');
    cy.get('input#search_product').type('dress');
    cy.get('#submit_search').click();
    cy.contains('Searched Products').should('be.visible');
  });
});
