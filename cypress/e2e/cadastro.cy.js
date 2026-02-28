import { faker } from "@faker-js/faker";

describe("Funcionalidade: Cadastro no Hub de Leitura", () => {
  beforeEach(() => {
    cy.visit("register.html");
  });

  it("Deve fazer cadastro com sucesso, usando função JS", () => {
    let email = `teste${Date.now()}@teste.com`;
    cy.get("#name").type("Fabio Araujo");
    cy.get("#email").type(email);
    cy.get("#phone").type("11123456789");
    cy.get("#password").type("Teste@123");
    cy.get("#confirm-password").type("Teste@123");
    cy.get("#terms-agreement").check();
    cy.get("#register-btn").click();
    cy.url().should("include", "dashboard");
  });

  it("Deve fazer cadastro com sucesso, usando faker", () => {
    let nome = faker.person.fullName();
    let email = faker.internet.email();

    cy.get("#name").type(nome);
    cy.get("#email").type(email);
    cy.get("#phone").type("11123456789");
    cy.get("#password").type("Teste@123");
    cy.get("#confirm-password").type("Teste@123");
    cy.get("#terms-agreement").check();
    cy.get("#register-btn").click();
    cy.url().should("include", "dashboard");
    cy.get("#user-name").should("contain", nome);
  });

  it.only('Deve dar erro ao criar uma conta sem nome, usando faker', () => {
    let email = faker.internet.email();

    cy.get("#email").type(email);
    cy.get("#phone").type("11123456789");
    cy.get("#password").type("Teste@123");
    cy.get("#confirm-password").type("Teste@123");
    cy.get("#terms-agreement").check();
    cy.get("#register-btn").click();
    cy.get(':nth-child(1) > .invalid-feedback').should("contain", "Nome deve ter pelo menos 2 caracteres")   
    
  });

  it.only('Deve dar erro ao criar uma conta sem email, usando faker', () => {
    let nome = faker.person.fullName();
    
    cy.get("#name").type(nome);
    cy.get("#phone").type("11123456789");
    cy.get("#password").type("Teste@123");
    cy.get("#confirm-password").type("Teste@123");
    cy.get("#terms-agreement").check();
    cy.get("#register-btn").click();
    
    
  });


});
