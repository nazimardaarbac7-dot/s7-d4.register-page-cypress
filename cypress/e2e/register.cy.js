  import { errorMessages } from "../../src/components/Register";

  describe('template spec', () => {
    describe('error messages',()=>{
      it('email error', () => {
        //arrange
        cy.visit('http://localhost:5174/');
        //act
        cy.get('[data-cy="email-input"]').type("beyza");
        //assert   
        cy.contains(errorMessages.email).should("be.visible");
        cy.get('[data-cy="submit-button"]').should("be.disabled");
        cy.get('[data-cy="submit-button"]').should("have.length",1);
    }); 
      it('email and password error' ,() => {
        //arrange
        cy.visit('http://localhost:5174/');
        //act
        cy.get('[data-cy="email-input"]').type("beyza");
        cy.get('[data-cy="password-input"]').type("beyza");
        //assert
        cy.contains(errorMessages.password).should("be.visible");
        cy.get('[data-cy="submit-button"]').should("be.disabled");
        cy.get('[data-cy="submit-button"]').should("have.length",2);
      })
      
  });
    
  });