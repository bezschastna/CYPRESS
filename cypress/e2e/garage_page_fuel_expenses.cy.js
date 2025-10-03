import LoginForm from "../pom/forms/LoginForm"
import HomePage from "../pom/pages/HomePage"
import GaragePage from "../pom/pages/GaragePage"
import AddAnExpenseDialog from "../pom/components/AddAnExpenseDialog";



describe('Verification of "Fuel expenses" page', () => {

    let enteredMileage;

    beforeEach(() => {
        cy.visit('/');
        HomePage.openSignInForm();
        LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
    })

    context('General test for "Add an expenses" dialog', () => {

        beforeEach(() => {
            GaragePage.clickAddCarButton();
            GaragePage.selectsRandomCarBrand();
            cy.wait(500);
            GaragePage.selectsRandomCarModel();
            enteredMileage = GaragePage.typeRandomMileage();
            GaragePage.clickAddButton();
            GaragePage.clickFuelExpensesLink();
        })

        afterEach(() => {
            GaragePage.clickClosePrimaryButton();
            GaragePage.clickGarageLink();
            GaragePage.listAddedCars
                .then(($carAmount) => {
                    for (let i = $carAmount.length; i > 0; i--) {
                        GaragePage.clickFirstEditIcon();
                        GaragePage.clickRemoveCarButton();
                        GaragePage.clickRemoveButton();
                    }
                })
        })

        it('Verify "Add an expense" dialog is opened after click on "Add an expense" button', () => {
            AddAnExpenseDialog.clickAddAnExpenseButton();
            GaragePage.modalDialog.should('be.visible');
        })

        it('Verify "Add an expense" dialog is opened after click on "Add an expense" button', () => {
            AddAnExpenseDialog.clickAddAnExpenseButton();
            GaragePage.modalDialog.should('be.visible');

        })
        it('Verify Register button is disabled initially when all fields are empty', () => {
            AddAnExpenseDialog.clickAddAnExpenseButton();
            GaragePage.addButton.should('be.disabled');
        })

        it('Verify it is possible to choose car in Vehicle dropdown list', () => {
            AddAnExpenseDialog.clickAddAnExpenseButton();
            AddAnExpenseDialog.carList
                .then(($option) => {
                    const count = $option.length;
                    const randomIndex = Math.floor(Math.random() * count);
                    const randomOption = $option[randomIndex];
                    const text = randomOption.textContent.trim();
                    AddAnExpenseDialog.vehicleField.select(randomOption.value);
                    AddAnExpenseDialog.selectedCar.should('have.text', text);
                })
        })

        it('Verify it is possible to select valid date in Report date field', () => {
            AddAnExpenseDialog.clickAddAnExpenseButton();
            AddAnExpenseDialog.clickDatePickerButton();

            AddAnExpenseDialog.monthsList
                .then($months => {
                    const randomMonthOption = $months[Math.floor(Math.random() * $months.length)];
                    const monthValue = randomMonthOption.getAttribute('value');
                    AddAnExpenseDialog.selectMonth(monthValue)
                        .then(() => {

                            AddAnExpenseDialog.yearsList
                                .then($years => {
                                    const randomYearOption = $years[Math.floor(Math.random() * $years.length)];
                                    const yearValue = randomYearOption.getAttribute('value');
                                    AddAnExpenseDialog.selectYear(yearValue)
                                        .then(() => {

                                            AddAnExpenseDialog.dateList.
                                                then($days => {
                                                    const randomDayOption = $days[Math.floor(Math.random() * $days.length)];
                                                    const dayValue = randomDayOption.textContent.trim().padStart(2, '0');
                                                    cy.wrap(randomDayOption).click().
                                                        then(() => {

                                                            AddAnExpenseDialog.dateInput.invoke('val').
                                                                then(dateValue => {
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
            AddAnExpenseDialog.clickDateInput();
            AddAnExpenseDialog.clearDateInput();
            AddAnExpenseDialog.typeInDateInput('23.23.2025');
            AddAnExpenseDialog.blurDateInput();
            AddAnExpenseDialog.dateInput.should('have.css', 'border-color', 'rgb(220, 53, 69)');
            AddAnExpenseDialog.reportDateBlock.find('.invalid-feedback').should('have.text', 'Invalid date');
        });

        it('Verify error message when Report date field is empty', () => {

            AddAnExpenseDialog.clickAddAnExpenseButton();
            AddAnExpenseDialog.clickDateInput();
            AddAnExpenseDialog.clearDateInput();
            AddAnExpenseDialog.blurDateInput();
            AddAnExpenseDialog.dateInput.should('have.css', 'border-color', 'rgb(220, 53, 69)');
            AddAnExpenseDialog.reportDateBlock.find('.invalid-feedback').should('have.text', 'Field is required');
        });
    })

    context('Tests with added cars', () => {

        beforeEach(() => {
            GaragePage.clickAddCarButton();
            GaragePage.selectsRandomCarBrand();
            cy.wait(500);
            GaragePage.selectsRandomCarModel();
            enteredMileage = GaragePage.typeRandomMileage();
            GaragePage.clickAddButton();
            GaragePage.clickFuelExpensesLink();
        })

        afterEach(() => {
            GaragePage.clickGarageLink();
            GaragePage.listAddedCars
                .then(($carAmount) => {
                    for (let i = $carAmount.length; i > 0; i--) {
                        GaragePage.clickFirstEditIcon();
                        GaragePage.clickRemoveCarButton();
                        GaragePage.clickRemoveButton();
                    }
                })
        });

        it('Verify it is possible to select car in car select dropdown', () => {
            AddAnExpenseDialog.carSelectDropdown.should('be.visible');
            AddAnExpenseDialog.clickCarSelectDropdown();
            AddAnExpenseDialog.listAddedCars
                .then($items => {
                    const randomIndex = Math.floor(Math.random() * $items.length);
                    const $randomItem = $items.eq(randomIndex);
                    cy.wrap($randomItem).click({ force: true });
                    cy.wait(500);
                    AddAnExpenseDialog.clickCarSelectDropdown();
                    cy.wrap($randomItem).should('have.class', 'disabled');
                });
        });

        it('Verify it is possible to close Add an expense dialog by clicking X', () => {
            AddAnExpenseDialog.clickAddAnExpenseButton();
            GaragePage.clickCloseHeaderButton();
            GaragePage.modalDialog.should('not.exist');
        })

        it('Verify it is possible to close Add an expense dialog by clicking Close button', () => {
            AddAnExpenseDialog.clickAddAnExpenseButton();
            GaragePage.clickClosePrimaryButton();
            GaragePage.modalDialog.should('not.exist');
        })
    });

    context('Tests without added cars', () => {

        beforeEach(() => {
            GaragePage.clickAddCarButton();
            GaragePage.selectsRandomCarBrand();
            cy.wait(500);
            GaragePage.selectsRandomCarModel();
            enteredMileage = GaragePage.typeRandomMileage();
            GaragePage.clickAddButton();
            GaragePage.listAddedCars
                .then(($carAmount) => {
                    for (let i = $carAmount.length; i > 0; i--) {
                        GaragePage.clickFirstEditIcon();
                        GaragePage.clickRemoveCarButton();
                        GaragePage.clickRemoveButton();
                        GaragePage.clickFuelExpensesLink();
                    }
                })
        })

        it('Verify there is no car selection dropdown when cars are absent', () => {
            AddAnExpenseDialog.carSelectDropdown.should('not.exist');
        })

        it('Verify that the “Add an expense” button is disabled when there are no cars', () => {
            AddAnExpenseDialog.addAnExpenseButton.should('be.visible');
            AddAnExpenseDialog.addAnExpenseButton.should('be.disabled');
        })
    })
})
