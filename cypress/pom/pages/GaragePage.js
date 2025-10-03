class GaragePage {

    get header() {
        return cy.contains('h1', 'Garage');
    }

    get addCarButton() {
        return cy.contains('button', 'Add car');
    }

    get addButton() {
        return cy.get('.modal-footer>button.btn-primary');
    }

    get closeHeaderButton() {
        return cy.get('.modal-header>button.close');
    }

    get modalDialog() {
        return cy.get('.modal-content');
    }

    get addCarBrands() {
        return cy.get('#addCarBrand option');
    }

    get selectedCarBrand() {
        return cy.get('#addCarBrand option:selected');
    }

    get addCarModels() {
        return cy.get('#addCarModel option');
    }

    get selectedCarModel() {
        return cy.get('#addCarModel option:selected');
    }

    get mileageInput() {
        return cy.get('#addCarMileage');
    }

    get mileageErrorMessage() {
        return cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback');
    }

    get carLimitError() {
        return cy.get('form>p.alert-danger');
    }

    get modalTitle() {
        return cy.get('.modal-title');
    }

    get closePrimaryButton() {
        return cy.get('.justify-content-end > button.btn-secondary');
    }

    get listAddedCars() {
        return cy.get('li.car-item');
    }

    get firstEditIcon() {
        return cy.get('span.icon-edit').first();
    }

    get removeCarButton() {
        return cy.get('button.btn-outline-danger');
    }

    get removeButton() {
        return cy.get('button.btn-danger');
    }

    get fuelExpensesLink() {
        return cy.get('nav.sidebar>a[href="/panel/expenses"]');
    }

    get GarageLink() {
        return cy.get('nav.sidebar>a[href="/panel/garage"]');
    }

    verifyPageHeaderIsVisible() {
        this.header.should('be.visible');
    }

    clickAddCarButton() {
        this.addCarButton.click();
    }

    selectsRandomCarBrand() {
        this.addCarBrands
            .then($options => {
                const randomIndex = Cypress._.random(0, $options.length - 1);
                const randomValue = $options.eq(randomIndex).val();
                return randomValue;
            })
            .then(selectedValue => {
                cy.get('#addCarBrand').select(selectedValue);
                cy.get('#addCarBrand').should('have.value', selectedValue);
            });
    }

    selectsRandomCarModel() {
        cy.get('#addCarModel option')
            .then($options => {
                const randomIndex = Cypress._.random(0, $options.length - 1);
                return randomIndex;
            })
            .then(randomIndex => {
                cy.get('#addCarModel').select(randomIndex);
            });
    }

    typeRandomMileage() {
        const randomNumber = Cypress._.random(0, 999999);
        this.mileageInput.type(randomNumber.toString());
        return randomNumber;
    }

    clickMileageInput() {
        this.mileageInput.click();
    }

    blurMileageInput() {
        this.mileageInput.blur();
    }

    enterMileageManually(value) {
        this.mileageInput.click().type(value);
    }

    pressMileageManually(value) {
        this.mileageInput.press(value);
    }

    clickAddButton() {
        this.addButton.click();
    }

    clickClosePrimaryButton() {
        this.closePrimaryButton.click();
    }

    clickCloseHeaderButton() {
        this.closeHeaderButton.click();
    }

    clickFirstEditIcon() {
        this.firstEditIcon.click();
    }

    clickRemoveCarButton() {
        this.removeCarButton.click();
    }

    clickRemoveButton() {
        this.removeButton.click();
    }

    clickFuelExpensesLink() {
        this.fuelExpensesLink.click();;
    }

    clickGarageLink() {
        this.GarageLink.click();
    }
}

export default new GaragePage();