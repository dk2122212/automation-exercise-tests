# Automation Exercise - Testes Automatizados com Cypress

Este projeto contém a automação dos casos de teste do site **Automation
Exercise**, conforme solicitado na atividade.

## 👥 Integrantes da Equipe

-   **Derick Santos Oliveira** -- RA: 01691956\
-   **José Gustavo Cavalcante Ferreira Silva** -- RA: 01705130

------------------------------------------------------------------------

## 📌 Casos de Teste Implementados

Foram automatizados os seguintes casos descritos na página oficial:\
🔗 https://automationexercise.com/test_cases

  Nº do Caso   Nome do Caso                                   Status
  ------------ ---------------------------------------------- -----------------
  1            Register User                                  ✔️ Implementado
  2            Login User with Correct Email and Password     ✔️ Implementado
  3            Login User with Incorrect Email and Password   ✔️ Implementado
  4            Logout User                                    ✔️ Implementado
  5            Register User with Existing Email              ✔️ Implementado
  6            Contact Us Form                                ✔️ Implementado
  8            Verify All Products and Product Detail Page    ✔️ Implementado
  9            Search Product                                 ✔️ Implementado
  10           Verify Product Detail Page                     ✔️ Implementado
  15           Place Order: Register Before Checkout          ✔️ Implementado

------------------------------------------------------------------------

## 🛠️ Tecnologias Utilizadas

-   **Cypress** 13+
-   **Node.js** 18+
-   **JavaScript**
-   **Git / GitHub**

------------------------------------------------------------------------

## 📁 Estrutura do Projeto

    automation-tests/
     ├── cypress/
     │   ├── e2e/
     │   │   ├── tc01_register_user.cy.js
     │   │   ├── tc02_login_user.cy.js
     │   │   ├── tc03_login_user_incorrect.cy.js
     │   │   ├── tc04_logout_user.cy.js
     │   │   ├── tc05_register_existing_user.cy.js
     │   │   ├── tc06_contact_us_form.cy.js
     │   │   ├── tc08_products_list.cy.js
     │   │   ├── tc09_search_product.cy.js
     │   │   ├── tc10_verify_product_detail.cy.js
     │   │   └── tc15_place_order_register_before_checkout.cy.js
     ├── cypress.config.js
     ├── package.json
     └── README.md

------------------------------------------------------------------------

## ▶️ Como Executar o Projeto

### 1. Instalar dependências

``` bash
npm install
```

### 2. Abrir o Cypress

``` bash
npx cypress open
```

### 3. Rodar todos os testes em modo headless

``` bash
npx cypress run
```

------------------------------------------------------------------------

## 📦 Download do Projeto

Se você ainda não baixou, o arquivo `.zip` pode ser obtido diretamente
pelo ChatGPT.

------------------------------------------------------------------------

## 📄 Licença

Projeto desenvolvido exclusivamente para fins acadêmicos.

------------------------------------------------------------------------

## ✔️ Conclusão

Todos os 10 casos solicitados foram implementados, testados e validados
com sucesso.\
O projeto está pronto para envio no **GitHub** e no **Microsoft Teams**.
