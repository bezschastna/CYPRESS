/// <reference types="cypress" />
import LoginForm from "../pom/forms/LoginForm"
import HomePage from "../pom/pages/HomePage"
import GaragePage from "../pom/pages/GaragePage"
import AddAnExpenseDialog from "../pom/components/AddAnExpenseDialog";

describe('Intercept tests', () => {

    beforeEach(() => {
        cy.visit('/');
        HomePage.openSignInForm();
    })

    it('Create fake car', () => {
        const fakeCars = {
            "status": "ok",
            "data": [
                {
                    "id": 405740,
                    "carBrandId": 1,
                    "carModelId": 1,
                    "initialMileage": 400,
                    "updatedMileageAt": "2025-09-30T16:32:25.000Z",
                    "carCreatedAt": "2025-09-30T16:32:25.000Z",
                    "mileage": 400,
                    "brand": "Audi",
                    "model": "TT",
                    "logo": "audi.png"
                },
            ]
        }

        cy.intercept('GET', '**/cars', fakeCars)

        LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
        cy.get('.car_name').should('have.length', 1)
    })

    it.only('Mock /cars to get fake response', () => {
        cy.intercept('GET', '**/cars', {
            statusCode: 403,
        });
        LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));

        GaragePage.verifyPageHeaderIsVisible();
        cy.get('.car_name').should('have.length', 1);

    })

        it.only('Mock /cars to get fake response', () => {
        cy.intercept('GET', '**/cars').as('getCars');
        LogInForm.signInWithCredentials('michael.krasnovskyi+testUser1@gmail.com', 'ZSgeVQhuU3qkvlG');
        cy.wait('@getCars').then((obj) => {
            cy.log(JSON.stringify(obj));
        })

        GaragePage.verifyPageHeaderIsVisible();
        cy.get('.car_name').should('have.length', 1);

    })


    
})