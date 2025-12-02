describe('TC06 - Contact Us', () => {
  it('Envia formulário com sucesso', () => {
    cy.visit('/');
    cy.get('a[href="/contact_us"]').click();
    cy.get('input[data-qa="name"]').type('Teste');
    cy.get('input[data-qa="email"]').type('teste@gmail.com');
    cy.get('input[data-qa="subject"]').type('Problema');
    cy.get('textarea[data-qa="message"]').type('Mensagem de teste');
    cy.get('input[data-qa="submit-button"]').click();
    cy.contains('Success!').should('be.visible');
  });
});
