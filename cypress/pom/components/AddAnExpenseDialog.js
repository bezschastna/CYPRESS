class AddExpense {

    get addAnExpenseButton() {
        return cy.get('div.item-group button.btn-primary')
}


    clickAddAnExpenseButton() {
        this.addAnExpenseButton.click()
}







}

export default new AddExpense()
