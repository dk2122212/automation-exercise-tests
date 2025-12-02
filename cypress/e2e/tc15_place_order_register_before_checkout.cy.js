// tc15_place_order_register_before_checkout.cy.js
describe('TC15 - Fazer Pedido Registrado', () => {
  it('Deve fazer pedido com usuário logado', () => {

    const email = `qa_${Date.now()}@mail.com`;

    cy.visit('/');
    cy.contains('Signup / Login').click();

    cy.get('input[data-qa="signup-name"]').type('Cliente QA');
    cy.get('input[data-qa="signup-email"]').type(email);
    cy.get('button[data-qa="signup-button"]').click();

    // FORMULÁRIO
    cy.get('#id_gender1', { timeout: 10000 }).click();
    cy.get('input[data-qa="password"]').type('123456');
    cy.get('select[data-qa="days"]').select('10');
    cy.get('select[data-qa="months"]').select('May');
    cy.get('select[data-qa="years"]').select('1999');

    cy.get('input[data-qa="first_name"]').type('Cliente');
    cy.get('input[data-qa="last_name"]').type('QA');
    cy.get('input[data-qa="address"]').type('Rua Teste 123');
    cy.get('input[data-qa="state"]').type('SP');
    cy.get('input[data-qa="city"]').type('São Paulo');
    cy.get('input[data-qa="zipcode"]').type('00000-000');
    cy.get('input[data-qa="mobile_number"]').type('11999999999');

    cy.get('button[data-qa="create-account"]').click();

    cy.contains('Account Created!').should('be.visible');

    // **CORREÇÃO PRINCIPAL**
    cy.contains('Continue').click({ force: true });

    // IR PARA PRODUTOS
    cy.contains('Products').click();

    // ADICIONAR AO CARRINHO
    cy.get('.add-to-cart').first().click({ force: true });
    cy.contains('View Cart').click();

    // FINALIZAR COMPRA
    cy.contains('Proceed To Checkout').click();

    cy.contains('Place Order').click();

    cy.get('input[data-qa="name-on-card"]').type('Cliente QA');
    cy.get('input[data-qa="card-number"]').type('1111222233334444');
    cy.get('input[data-qa="cvc"]').type('123');
    cy.get('input[data-qa="expiry-month"]').type('12');
    cy.get('input[data-qa="expiry-year"]').type('2028');

    cy.get('button[data-qa="pay-button"]').click();

    cy.contains('Order Placed!').should('be.visible');
  });
});
