// tc10_verify_product_detail.cy.js
describe('TC10 - Detalhes do Produto', () => {
  it('Deve abrir página de detalhes', () => {
    cy.visit('https://automationexercise.com/')

    // Ir para PRODUCTS
    cy.contains('Products').click()

    // Esperar carregar
    cy.get('.features_items', { timeout: 10000 }).should('be.visible')

    // Clicar no primeiro produto
    cy.get('.product-image-wrapper').first().find('a').contains('View Product').click()

    // Verificar detalhes (com timeout maior)
    cy.contains('Availability', { timeout: 10000 }).should('be.visible')
    cy.contains('Condition').should('be.visible')
    cy.contains('Brand').should('be.visible')
  })
})
