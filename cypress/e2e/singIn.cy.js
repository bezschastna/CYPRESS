/// <reference types="cypress" />
import HomePage from "../pom/pages/HomePage";
import LoginForm from "../pom/forms/LoginForm";
import GaragePage from "../pom/pages/GaragePage";

describe('Sign In tests with POM', () => {

    beforeEach(() => {
        cy.visit('/');
        HomePage.openSignInForm();
    })
    it('Successful sign in', () => {
        LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
        debugger;
        GaragePage.verifyPageHeaderIsVisible();
        // cy.pause();

    })

    it('Sign in without email', () => {
        LoginForm.triggerErrorOnField('email');
        LoginForm.verifyValidationIsTriggeredOnField('email', 'empty');
    })

    it('Sign in with incorrect email', () => {
        LoginForm.enterEmail('test');
        LoginForm.triggerErrorOnField('email', 'incorrect');
    })

    it('Sign in without password', () => {
        LoginForm.triggerErrorOnField('password');
        LoginForm.verifyValidationIsTriggeredOnField('password', 'empty');
    })

    it('Sign in with wrong credentials', () => {
        LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), 'test');
        LoginForm.verifyWrongCredentialsErrorIsVisible();
    })

    it('Close Log in form via close icon', () => {
        LoginForm.closeForm();
        LoginForm.verifyTitleIsNotVisible();
    })
})

describe('Sign In tests without POM', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('.header_signin').click();
    })

    it('Successful sign in', () => {
        cy.get('#signinEmail').type(Cypress.env('USER_EMAIL'));
        cy.get('#signinPassword').type(Cypress.env('USER_PASSWORD'));
        cy.get('.modal-footer .btn-primary').click();
        cy.get('h1').should('have.text', 'Garage');
    })

    it('Sign in without email', () => {
        cy.get('#signinEmail').focus();
        cy.get('#signinEmail').blur();
        cy.get('#signinEmail').should('have.class', 'ng-invalid');
        cy.get('.form-group').first().find('.invalid-feedback p').should('have.text', 'Email required');
        // cy.get('.form-group:first-child .invalid-feedback p').should('have.text', 'Email required');
    })

    it('Sign in with incorrect email', () => {
        cy.get('#signinEmail').type('test');
        cy.get('#signinEmail').blur();
        cy.get('#signinEmail').should('have.class', 'ng-invalid');
        cy.get('.form-group').first().find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Sign in without password', () => {
        cy.get('#signinPassword').focus();
        cy.get('#signinPassword').blur();
        cy.get('#signinPassword').should('have.class', 'ng-invalid');
        cy.get('.form-group').eq(1).find('.invalid-feedback p').should('have.text', 'Password required');
    })

    it('Sign in with wrong credentials', () => {
        cy.get('#signinEmail').type('yuliia.test@gmail.com');
        cy.get('#signinPassword').type('test');
        cy.get('.modal-footer .btn-primary').click();
        cy.get('.alert-danger').should('have.text', 'Wrong email or password');
    })

    it('Close Log in form via close icon', () => {
        cy.get('app-signin-modal [aria-label="Close"]').click();
        cy.get('app-signin-modal h4').should('not.be.visible');
    })
})