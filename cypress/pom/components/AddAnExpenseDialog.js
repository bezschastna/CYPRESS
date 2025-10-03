class AddExpense {

    get addAnExpenseButton() {
        return cy.get('div.item-group button.btn-primary');
    }

    get carSelectDropdown() {
        return cy.get('#carSelectDropdown');
    }

    get listAddedCars() {
        return cy.get('li.dropdown-item');
    }

    get vehicleField() {
        return cy.get('#addExpenseCar');
    }

    get carList() {
        return cy.get('#addExpenseCar').find('option');
    }

    get selectedCar() {
        return cy.get('#addExpenseCar').find('option:selected');
    }

    get datePickerButton() {
        return cy.get('button.date-picker-toggle');
    }

    get dateList() {
        return cy.get('div[role="gridcell"] div.btn-light:not(.outside)');
    }

    get monthSelector() {
        return cy.get('select[aria-label="Select month"]');
    }

    get monthsList() {
        return cy.get('select[aria-label="Select month"]').find('option');
    }

    get yearSelector() {
        return cy.get('select[aria-label="Select year"]');
    }

    get yearsList() {
        return cy.get('select[aria-label="Select year"]').find('option');
    }

    get dateInput() {
        return cy.get('#addExpenseDate');
    }

    get reportDateBlock() {
        return cy.get('div.form-group:nth-of-type(2)');
    }

    clickAddAnExpenseButton() {
        this.addAnExpenseButton.click();
    }

    clickCarSelectDropdown() {
        this.carSelectDropdown.click();
    }

    clickDatePickerButton() {
        this.datePickerButton.click();
    }

    selectMonth(month) {
        return this.monthSelector.select(month);
    }

    selectYear(year) {
        return this.yearSelector.select(year);
    }

    clickDateInput() {
        this.dateInput.click();
    }

    clearDateInput() {
        this.dateInput.clear();
    }

    typeInDateInput(date) {
        this.dateInput.type(date);
    }

    blurDateInput() {
        this.dateInput.blur();
    }
}

export default new AddExpense()
