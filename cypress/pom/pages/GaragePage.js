class GaragePage {

    get header() {
        return cy.contains('h1', 'Garage');
    }

    get addCarButton() {
        return cy.contains('button', 'Add car')
    }

    get addCarBrands() {
        return cy.get('#addCarBrand option')
    }

    get selectedCarBrand() {
        return cy.get('#addCarBrand option:selected')
    }

    get addCarModels() {
        return cy.get('#addCarModel option')
    }

    get mileageInput() {
        return cy.get('#addCarMileage');
    }

    get addButton() {
        return cy.get('.modal-footer>button.btn-primary');
    }
    
    verifyPageHeaderIsVisible() {
        this.header.should('be.visible');
    }

    clickAddCarButton() {
        this.addCarButton.click()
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

    getSelectedCarBrandText() {
        //  this.selectedCarBrand.invoke('text').then(text => {
        //          return text.trim();
            return cy.get('#addCarBrand option:selected').invoke('text').then(text => {
        return text.trim();
    })}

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

    typeMileageManually(value) {
        this.mileageInput.click().type(value)

    }

    clickAddButton() {
        this.addButton.click()
    }

}

export default new GaragePage();