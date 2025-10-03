import LoginForm from "../pom/forms/LoginForm"
import HomePage from "../pom/pages/HomePage"
import GaragePage from "../pom/pages/GaragePage"
import AddAnExpenseDialog from "../pom/components/AddAnExpenseDialog";



describe('Verification of "Fuel expenses" page', () => {

            let enteredMileage;

    beforeEach(() => {
        cy.visit('/')
        HomePage.openSignInForm();
        LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
    })

    context('Verify adding an expenses to the car', () => {

        beforeEach(() => {
            GaragePage.clickAddCarButton();
            GaragePage.selectsRandomCarBrand();
            cy.wait(500);
            GaragePage.selectsRandomCarModel();
            enteredMileage = GaragePage.typeRandomMileage();
            GaragePage.clickAddButton();
            cy.get('nav.sidebar>a[href="/panel/expenses"]').click();
        })

        it('Verify it is possible to select car in car select dropdown', () => {
            cy.get('#carSelectDropdown').click();
            cy.get('li.dropdown-item').then($items => {
                const randomIndex = Math.floor(Math.random() * $items.length);
                const $randomItem = $items.eq(randomIndex);
                cy.wrap($randomItem).click();
                cy.get('li.dropdown-item').eq(randomIndex).should('have.class', 'disabled');;
            });
        });

        it('Verify "Add an expense" dialog is opened after click on "Add an expense" button', () => {
            cy.get('div.item-group button.btn-primary').click();
            GaragePage.modalDialog.should('be.visible');
        })

        it('Verify it is possible to close Add an expense dialog by clicking X', () => {
            cy.get('div.item-group button.btn-primary').click();
            GaragePage.clickCloseHeaderButton()
            GaragePage.modalDialog.should('not.exist');
        })

        it('Verify it is possible to close Add an expense dialog by clicking Close button', () => {
            cy.get('div.item-group button.btn-primary').click();
            GaragePage.clickClosePrimaryButton()
            GaragePage.modalDialog.should('not.exist');
        })

        it('Verify Register button is disabled initially when all fields are empty', () => {
            cy.get('div.item-group button.btn-primary').click();
            GaragePage.addButton.should('be.disabled')
        })

        it('Verify it is possible to choose car in Vehicle dropdown list', () => {
            cy.get('div.item-group button.btn-primary').click();
            cy.get('#addExpenseCar option').then (($option) => {
            const count = $option.length;
            const randomIndex = Math.floor(Math.random() * count);
            const randomOption = $option[randomIndex];
            const text = randomOption.textContent.trim();
            cy.get('#addExpenseCar').select(randomOption.value);
            cy.get('#addExpenseCar').find('option:selected').should('have.text', text);
        })
        })

it('Verify it is possible to select valid date in Report date field', () => {
    AddAnExpenseDialog.clickAddAnExpenseButton();
    cy.get('button.date-picker-toggle').click();

    cy.get('select[aria-label="Select month"] option').then($months => {
        const randomMonthOption = $months[Math.floor(Math.random() * $months.length)];
        const monthValue = randomMonthOption.getAttribute('value'); 
        cy.get('select[aria-label="Select month"]').select(monthValue).then(() => {

            cy.get('select[aria-label="Select year"] option').then($years => {
                const randomYearOption = $years[Math.floor(Math.random() * $years.length)];
                const yearValue = randomYearOption.getAttribute('value');
                cy.get('select[aria-label="Select year"]').select(yearValue).then(() => {

                    cy.get('div[role="gridcell"] div.btn-light:not(.outside)').then($days => {
                        const randomDayOption = $days[Math.floor(Math.random() * $days.length)];
                        const dayValue = randomDayOption.textContent.trim().padStart(2, '0');
                        cy.wrap(randomDayOption).click().then(() => {

                            cy.get('#addExpenseDate').invoke('val').then(dateValue => {
                                const parts = dateValue.split('.');
                                const actualDay = parts[0].padStart(2, '0');
                                const actualMonth = parts[1].padStart(2, '0');
                                const actualYear = parts[2];

                                const expectedDate = `${dayValue}.${actualMonth}.${actualYear}`;
                                expect(`${actualDay}.${actualMonth}.${actualYear}`).to.eq(expectedDate);
                            });
                        });
                    });
                });
            });
        });
    });
});

it('Verify error message when manually enter the date in an invalid format', () => {
    
    AddAnExpenseDialog.clickAddAnExpenseButton();
    cy.get('#addExpenseDate').click().clear().type('23.23.2025').blur()
                cy.get('#addExpenseDate').should('have.css', 'border-color', 'rgb(220, 53, 69)');
                cy.get('div.form-group:nth-of-type(2)').find('.invalid-feedback').should('have.text', 'Invalid date');

});

it('Verify error message when Report date field is empty', () => {
    
    AddAnExpenseDialog.clickAddAnExpenseButton();
    cy.get('#addExpenseDate').click().clear().blur()
                cy.get('#addExpenseDate').should('have.css', 'border-color', 'rgb(220, 53, 69)');
                cy.get('div.form-group:nth-of-type(2)').find('.invalid-feedback').should('have.text', 'Field is required');

});
});

    context('General tests', () => {

        it('Verify that the “Add an expense” button is disabled when there are no cars', () => {
            GaragePage.listAddedCars
                .then(($carAmount) => {
                    for (let i = $carAmount.length; i > 0; i--) {


                        GaragePage.clickFirstEditIcon();
                        GaragePage.clickRemoveCarButton();
                        GaragePage.clickRemoveButton();
                    }
                })

            cy.get('nav.sidebar>a[href="/panel/expenses"]').click()
            cy.wait(500)
            cy.get('div.item-group button.btn-primary').should('be.disabled')
        })

        it('Verify there is no car select dropdown when cars are absent', () => {
            cy.get('#carSelectDropdown').should('not.exist')
        })
    })

      })

   