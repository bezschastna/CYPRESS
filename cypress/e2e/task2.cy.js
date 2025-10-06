/// <reference types="cypress" />
import HomePage from "../pom/pages/HomePage";
import LoginForm from "../pom/forms/LoginForm";

it('Check that name of user is Polar Bear', () => {

    const fakeUserName = {
        "status": "ok",
        "data": {
            "userId": 265482,
            "photoFilename": "default-user.png",
            "name": "Polar",
            "lastName": "Bear"
        }
    }
    cy.visit('/');
    HomePage.openSignInForm();
    cy.intercept('GET', '**/api/users/profile', fakeUserName).as('fakeProfile');
    LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
    cy.get('div.sidebar_btn-group a[href="/panel/profile"]').click();
    cy.wait('@fakeProfile');
    cy.get('div.profile p').should('have.text', 'Polar Bear');
})


