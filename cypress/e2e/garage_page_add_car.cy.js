import LoginForm from "../pom/forms/LoginForm"
import HomePage from "../pom/pages/HomePage"
import GaragePage from "../pom/pages/GaragePage"

        let selectedBrandName;
        let selectedModelName;
        let enteredMileage;

describe('Verification of "Add car" dialog', () => {

    beforeEach(() => {
        cy.visit('/')
        HomePage.openSignInForm();
        LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
    })

    context('"Add car" functionality verification', () => {

        beforeEach(() => {
            GaragePage.clickAddCarButton();
        })
        
        it('Verify "Add a car" dialog appears on "Add button" button click', () => {
            GaragePage.modalTitle.should('have.text', 'Add a car');
        })

        it.only('Verify successful car addition with all valid data ', () => {

            GaragePage.selectsRandomCarBrand();
            GaragePage.selectedCarBrand.invoke('text').then(text => {
                selectedBrandName = text.trim();
            });
            cy.wait(500);
            GaragePage.selectsRandomCarModel();
            GaragePage.selectedCarModel.invoke('text').then(text => {
                selectedModelName = text.trim();
            });

            enteredMileage = GaragePage.typeRandomMileage();

            GaragePage.clickAddButton();

            GaragePage.modalTitle.should('not.exist');

            cy.then(() => {

                const fullCarName = `${selectedBrandName} ${selectedModelName}`;


                cy.contains('p.car_name', fullCarName).closest('li.car-item').find('input[type="number"]').should('have.value', enteredMileage);
            });
        });

        it(('Verify "Add a car" dialog closes when clicking the "Cancel" button'), () => {
            GaragePage.clickClosePrimaryButton();
            GaragePage.modalTitle.should('not.exist');
        })

        it('Verify "Add a car" dialog closes when clicking the "X" button', () => {
            GaragePage.clickCloseHeaderButton();
            GaragePage.modalDialog.should('not.exist');
        })

        it('Verify "Add" button is disabled initially on dialog opening', () => {
            GaragePage.addButton.should('be.disabled');
        })

        it('Verify successful selection of brand', () => {

            GaragePage.selectsRandomCarBrand();
            GaragePage.selectedCarBrand.invoke('text').then(text => {
                selectedBrandName = text.trim();
                GaragePage.selectedCarBrand.should('have.text', selectedBrandName);
            });
        });

        it('Verify successful selection of model', () => {
            GaragePage.selectsRandomCarModel();
            GaragePage.selectedCarModel.invoke('text').then(text => {
                selectedModelName = text.trim();
                GaragePage.selectedCarModel.should('have.text', selectedModelName);
            });
        })

        it('Verify Model dropdown options updates correctly after changing Brand', () => {

            const BRAND_MODELS = {
                'Audi': ['TT', 'R8', 'Q7', 'A6', 'A8'],
                'BMW': ['3', '5', 'X5', 'X6', 'Z3'],
                'Ford': ['Fiesta', 'Focus', 'Fusion', 'Transit', 'Mondeo', 'Sierra'],
                'Porsche': ['Cayenne', 'Panamera', '911'],
                'Fiat': ['Palio', '500', 'Panda', 'Ducato', 'Punto', 'Scudo'],
            };

            GaragePage.selectsRandomCarBrand();
            GaragePage.selectedCarBrand.invoke('text').then(text => {
                selectedBrandName = text.trim();
            })
                .then(() => {
                    GaragePage.selectsRandomCarModel();
                    GaragePage.selectedCarModel.invoke('text').then(text => {
                        selectedModelName = text.trim();
                    });
                })
                .then(() => {
                    const expectedModels = BRAND_MODELS[selectedBrandName];
                    expect(expectedModels).to.include(selectedModelName, `expected ${selectedBrandName}  to include ${selectedModelName}`);
                });
        });

        it('Verify there is no error message when entering minimum value (0) in Mileage field', () => {
            GaragePage.enterMileageManually(0);
            GaragePage.mileageErrorMessage.should('not.exist');
        })

        it('Verify there is no error message when entering minimum value (999999) in Mileage field', () => {
            GaragePage.enterMileageManually(999999);
            GaragePage.mileageErrorMessage.should('not.exist');
        })

        it('Verify error message when exceeding maximum value (1000000)', () => {
            GaragePage.enterMileageManually(1000000);
            GaragePage.blurMileageInput();
            GaragePage.mileageInput.should('be.visible');
            GaragePage.mileageInput.should('have.css', 'border-color', 'rgb(220, 53, 69)');
            GaragePage.mileageErrorMessage.should('have.text', 'Mileage has to be from 0 to 999999');
        })

        it('Verify error message when entering negative numbers', () => {
            GaragePage.enterMileageManually(-1);
            GaragePage.blurMileageInput();
            GaragePage.mileageInput.should('be.visible');
            GaragePage.mileageInput.should('have.css', 'border-color', 'rgb(220, 53, 69)');
            GaragePage.mileageErrorMessage.should('have.text', 'Mileage has to be from 0 to 999999');
        })

        it('It is possible to enter "e" between digits in Mileage field', () => {
            GaragePage.clickMileageInput();
            GaragePage.enterMileageManually('7e2');
            GaragePage.blurMileageInput();
            GaragePage.mileageInput.should('be.visible');
            GaragePage.mileageErrorMessage.should('not.exist');
        })

        it('Verify error message when entering "e" as the first symbol in Mileage field', () => {
            GaragePage.clickMileageInput();
            GaragePage.pressMileageManually('e');
            GaragePage.blurMileageInput();
            GaragePage.mileageInput.should('be.visible');
            GaragePage.mileageInput.should('have.css', 'border-color', 'rgb(220, 53, 69)');
            GaragePage.mileageErrorMessage.should('have.text', 'Mileage cost required');
        })

        it('Verify error message when entering "." as the first symbol in Mileage field', () => {
            GaragePage.clickMileageInput();
            GaragePage.pressMileageManually('.');
            GaragePage.blurMileageInput();
            GaragePage.mileageInput.should('be.visible');
            GaragePage.mileageInput.should('have.css', 'border-color', 'rgb(220, 53, 69)');
            GaragePage.mileageErrorMessage.should('have.text', 'Mileage cost required');
        })

        it('Verify error message when Mileage field is empty', () => {
            GaragePage.clickMileageInput();
            GaragePage.blurMileageInput();
            GaragePage.mileageInput.should('be.visible');
            GaragePage.mileageInput.should('have.css', 'border-color', 'rgb(220, 53, 69)');
            GaragePage.mileageErrorMessage.should('have.text', 'Mileage cost required');
        })
    })

    context('Check car limit and delete car', () => {

        it.only('Verify error message when cars limit reached', () => {

            GaragePage.listAddedCars
                .then(($carAmount) => {
                    for (let i = $carAmount.length; i < 26; i++) {
                        cy.log(i);
                        GaragePage.clickAddCarButton();
                        GaragePage.selectsRandomCarBrand();

                        GaragePage.selectedCarBrand.invoke('text').then(text => {
                            selectedBrandName = text.trim();
                        });
                        cy.wait(500)
                        GaragePage.selectsRandomCarModel();

                        GaragePage.selectedCarModel.invoke('text').then(text => {
                            selectedModelName = text.trim();
                        });
                        enteredMileage = GaragePage.typeRandomMileage();

                        GaragePage.clickAddButton();

                        if (i == 25) {
                            GaragePage.carLimitError.should('be.visible').should('have.text', 'Cars limit reached');
                        }

                    }
                })
        })

        it.only('Check successful deleting all cars', () => {
            GaragePage.listAddedCars
                .then(($carAmount) => {
                    for (let i = $carAmount.length; i > 0; i--) {


                        GaragePage.clickFirstEditIcon();
                        GaragePage.clickRemoveCarButton();
                        GaragePage.clickRemoveButton();
                    }
                })
            GaragePage.modalDialog.should('not.exist');


        })
    })
})



       
               

            



    








// // 

// // describe('Verification of "Add car" dialog without POM', () => {


//         let selectedBrandName;
//         let selectedModelName;
//         let enteredMileage;

// describe('Verification of "Add car" dialog', () => {

//     beforeEach(() => {
//         cy.visit('/')
//         HomePage.openSignInForm();
//         LoginForm.signInWithCredentials(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
//     })

//     context('"Add car" functionality verification', () => {

//        beforeEach(() => {
//         cy.contains('button', 'Add car').click();
//     })
//         it('Verify "Add a car" dialog appears on "Add button" button click', () => {
//             cy.get('.modal-title').should('have.text', 'Add a car');
//         })

//         it('Verify successful car addition with all valid data ', () => {


//             GaragePage.selectsRandomCarBrand();
//             cy.get('#addCarBrand option:selected').invoke('text').then(text => {
//                 selectedBrandName = text.trim();
//             });

//             GaragePage.selectsRandomCarModel();
//             cy.get('#addCarModel option:selected').invoke('text').then(text => {
//                 selectedModelName = text.trim();
//             });

//             enteredMileage = GaragePage.typeRandomMileage();

//             GaragePage.clickAddButton();

//             cy.get('.modal-title').should('not.exist')


//             cy.then(() => {

//                 const fullCarName = `${selectedBrandName} ${selectedModelName}`;
                

//                 cy.contains('p.car_name', fullCarName).closest('li.car-item').find('input[type="number"]').should('have.value', enteredMileage)
//             });
//         });

//         it(('Verify "Add a car" dialog closes when clicking the "Cancel" button'), () => {
//             cy.get('.justify-content-end > button.btn-secondary').click();
//             cy.get('.modal-content').should('not.exist');
//         })

//         it('Verify "Add a car" dialog closes when clicking the "X" button', () => {
//             cy.get('.modal-header>button.close').click();
//             cy.get('.modal-content').should('not.exist');
//         })

//         it('Verify "Add" button is disabled initially on dialog opening', () => {
//             cy.get('.modal-footer>button.btn-primary').should('be.disabled');
//         })

//         it('Verify successful selection of brand', () => {
    
//             GaragePage.selectsRandomCarBrand();
//             cy.get('#addCarBrand option:selected').invoke('text').then(text => {
//                 selectedBrandName = text.trim();
//             cy.get('#addCarBrand option:selected').should('have.text', selectedBrandName);
//         });
//       });

//         it('Verify successful selection of model', () => {
//             GaragePage.selectsRandomCarModel();
//             cy.get('#addCarModel option:selected').invoke('text').then(text => {
//                 selectedModelName = text.trim();
//             cy.get('#addCarModel option:selected').should('have.text', selectedModelName);
//             });
//         })

//         it.only('Verify Model dropdown options updates correctly after changing Brand', () => {

//             const BRAND_MODELS = {
//             'Audi': ['TT', 'R8', 'Q7', 'A6', 'A8'],
//             'BMW': ['3', '5', 'X5', 'X6', 'Z3'],
//             'Ford': ['Fiesta', 'Focus', 'Fusion', 'Transit', 'Mondeo', 'Sierra'],
//             'Porsche': ['Cayenne', 'Panamera', '911'],
//             'Fiat': ['Palio','500', 'Panda', 'Ducato', 'Punto', 'Scudo'],
//         };

//             GaragePage.selectsRandomCarBrand();
    
//             cy.get('#addCarBrand option:selected').invoke('text').then(text => {
//             selectedBrandName = text.trim();
//             })
//             .then(() => {
//                 GaragePage.selectsRandomCarModel(); 
//                 cy.get('#addCarModel option:selected').invoke('text').then(text => {
//                     selectedModelName = text.trim();
//                 });
//             })
//             .then(() => {
//                 const expectedModels = BRAND_MODELS[selectedBrandName];
//                 expect(expectedModels).to.include(selectedModelName, `expected ${selectedBrandName}  to include ${selectedModelName}`);
                
//             });
// });

//         it('Verify there is no error message when entering minimum value (0) in Mileage field', () => {
//             GaragePage.enterMileageManually(0);
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback').should('not.exist'); 
//         })

//         it('Verify there is no error message when entering minimum value (999999) in Mileage field', () => {
//             GaragePage.enterMileageManually(999999);
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback').should('not.exist'); 
//         })

//         it('Verify error message when exceeding maximum value (1000000)', () => {
//             GaragePage.enterMileageManually(1000000);
//             cy.get('#addCarMileage').blur()
//             cy.get('#addCarMileage').should('be.visible');
//             cy.get('#addCarMileage').should('have.css', 'border-color', 'rgb(220, 53, 69)');
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Mileage has to be from 0 to 999999') 
//         })

//         it('Verify error message when entering negative numbers', () => {
//             GaragePage.enterMileageManually(-1);
//             cy.get('#addCarMileage').blur()
//             cy.get('#addCarMileage').should('be.visible');
//             cy.get('#addCarMileage').should('have.css', 'border-color', 'rgb(220, 53, 69)');
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Mileage has to be from 0 to 999999') 
//         })

//          it('It is possible to enter "e" between digits in Mileage field', () => {
//             cy.get('#addCarMileage').click()
//             cy.get('#addCarMileage').type('7e2')
//             cy.get('#addCarMileage').blur()
//             cy.get('#addCarMileage').should('be.visible');
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback').should('not.exist'); 
//         })

//         it('Verify error message when entering "e" as the first symbol in Mileage field', () => {
//             cy.get('#addCarMileage').click()
//             cy.get('#addCarMileage').press('e')
//             cy.get('#addCarMileage').blur()
//             cy.get('#addCarMileage').should('be.visible');
//             cy.get('#addCarMileage').should('have.css', 'border-color', 'rgb(220, 53, 69)');
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Mileage cost required') 
//                     })

//         it('Verify error message when entering "." as the first symbol in Mileage field', () => {
//             cy.get('#addCarMileage').click()
//             cy.get('#addCarMileage').press('.')
//             cy.get('#addCarMileage').blur()
//             cy.get('#addCarMileage').should('be.visible');
//             cy.get('#addCarMileage').should('have.css', 'border-color', 'rgb(220, 53, 69)');
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Mileage cost required') 
//         })

//         it('Verify error message when Mileage field is empty', () => {
//             cy.get('#addCarMileage').click()
//             cy.get('#addCarMileage').blur()
//             cy.get('#addCarMileage').should('be.visible');
//             cy.get('#addCarMileage').should('have.css', 'border-color', 'rgb(220, 53, 69)');
//             cy.get('div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Mileage cost required') 
//         })


//         })
     

//      context('Check car limit', () => {

//         it.only('Verify error message when cars limit reached', () => {

//             cy.get('li.car-item')
//             .then(($carAmount) => {for(let i = $carAmount.length; i <26; i++ ) {
//                 cy.log(i)
//                 cy.contains('button', 'Add car').click();
//             GaragePage.selectsRandomCarBrand();
//             cy.get('#addCarBrand option:selected').invoke('text').then(text => {
//                 selectedBrandName = text.trim();
//             });

//             GaragePage.selectsRandomCarModel();
//             cy.get('#addCarModel option:selected').invoke('text').then(text => {
//                 selectedModelName = text.trim();
//             });

//             enteredMileage = GaragePage.typeRandomMileage();

//            cy.get('div.modal-footer> button.btn-primary').click()
//            cy.get('form>p.alert-danger').should('be.visible').should('have.text', 'Cars limit reached')

//             }})
//         })


//      })})