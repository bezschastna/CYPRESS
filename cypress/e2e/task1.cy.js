/// <reference types="cypress" />

describe('API tests for Garage page', () => {

    it('Check all models is present in the list [/cars/models]', () => {
        const expectedModels = [
            "TT", "R8", "Q7", "A6", "A8",
            "3", "5", "X5", "X6", "Z3",
            "Fiesta", "Focus", "Fusion", "Mondeo", "Sierra",
            "911", "Cayenne", "Panamera",
            "Palio", "Ducato", "Panda", "Punto", "Scudo"
        ];

        cy.request('/api/cars/models').then((response) => {
            const actualModels = response.body.data.map(models => models.title);
            expectedModels.forEach(title => {
                expect(response.status).to.eq(200);
                expect(actualModels).to.include(title);
            });
        });
    });

    context('Private requests', () => {

        let sid;
        let carId;
        let mileage;
        let expenseID;
        let randomBrandId;
        let randomModelId;
        let date = new Date().toISOString().split('T')[0];

        before(() => {
            cy.request('POST', '/api/auth/signin', {
                email: "bezschastna.yuliia+8@gmail.com",
                password: "123456hU",
                remember: false
            }).then((response) => {
                sid = String(response.headers['set-cookie']).split(';')[0];
                expect(response.status).to.eq(200);

                cy.request({
                    method: 'GET',
                    url: '/api/cars/brands',
                    headers: { Cookie: sid },
                }).then((response) => {
                    const brands = response.body.data;
                    const brandIds = brands.map(b => b.id);
                    randomBrandId = brandIds[Math.floor(Math.random() * brandIds.length)];
                    cy.log(randomBrandId);

                    cy.request('GET', '/api/cars/models').then((response) => {
                        const models = response.body.data;
                        const modelsForBrand = models.filter(m => m.carBrandId == randomBrandId);
                        randomModelId = modelsForBrand[Math.floor(Math.random() * modelsForBrand.length)].id;
                        cy.log(randomModelId);

                        cy.request({
                            method: 'POST',
                            url: '/api/cars',
                            headers: { Cookie: sid },
                            body: {
                                carBrandId: randomBrandId,
                                carModelId: randomModelId,
                                mileage: Math.floor(Math.random() * 1000)
                            }
                        }).then((response) => {
                            carId = response.body.data.id;
                            expect(response.status).to.eq(201);

                            cy.request({
                                method: 'GET',
                                url: `/api/cars/${carId}`,
                                headers: { Cookie: sid }
                            }).then((response) => {
                                mileage = Number(response.body.data.mileage);
                                expect(response.status).to.eq(200);
                                cy.log(mileage)
                            });
                        });
                    });
                });
            });
        });

        it('Check it is possible to change car information', () => {
            cy.request({
                method: 'PUT',
                url: `/api/cars/${carId}`,
                headers: { 'Cookie': sid },
                body: {
                    carBrandId: randomBrandId,
                    carModelId: randomModelId,
                    mileage: mileage + 1000
                }
            }).then((response) => {
                expect(response.body.data.mileage).to.eq(mileage + 1000);
                expect(response.status).to.eq(200);
                cy.log(mileage + 1000)
            });
        });

        it('Check it is possible to creates an expense', () => {
            cy.request({
                method: 'POST',
                url: '/api/expenses',
                headers: { 'Cookie': sid },
                body: {
                    carId: carId,
                    reportedAt: date,
                    mileage: mileage + 1000,
                    liters: 11,
                    totalCost: 11,
                    forceMileage: false
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.data.mileage).to.eq(mileage + 1000);
                expect(response.body.data.reportedAt).to.eq(date);
                cy.log(mileage + 1000)
            });
        });

        it('Check it is possible to edits an expense', () => {
            cy.request({
                method: 'POST',
                url: '/api/expenses',
                headers: { 'Cookie': sid },
                body: {
                    carId: carId,
                    reportedAt: date,
                    mileage: mileage + 10000,
                    liters: 11,
                    totalCost: 11,
                    forceMileage: false
                }
            }).then((response) => {
                expenseID = response.body.data.id;
                (cy.log(mileage + 10000))

                cy.request({
                    method: 'PUT',
                    url: `/api/expenses/${expenseID}`,
                    headers: { 'Cookie': sid },
                    body: {
                        carId: carId,
                        reportedAt: date,
                        mileage: mileage + 20000,
                        liters: 11,
                        totalCost: 11,
                        forceMileage: false
                    }
                }).then((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body.data.mileage).to.eq(mileage + 20000);
                    expect(response.body.data.reportedAt).to.eq(date);
                    cy.log(mileage + 20000)
                });
            });
        });

        it('Check it is possible to removes an expense', () => {
            cy.request({
                method: 'POST',
                url: '/api/expenses',
                headers: { 'Cookie': sid },
                body: {
                    carId: carId,
                    reportedAt: date,
                    mileage: mileage + 10000,
                    liters: 11,
                    totalCost: 11,
                    forceMileage: false
                }
            }).then((response) => {
                expenseID = response.body.data.id;

                cy.request({
                    method: 'DELETE',
                    url: `/api/expenses/${expenseID}`,
                    headers: { 'Cookie': sid }
                }).then((response) => {
                    expect(response.status).to.eq(200);
                });
            });
        });

        after(() => {
            cy.request({
                method: 'GET',
                url: '/api/cars',
                headers: { 'Cookie': sid }
            }).then((response) => {
                const cars = response.body.data;
                cars.forEach(car => {
                    cy.request({
                        method: 'DELETE',
                        url: `/api/cars/${car.id}`,
                        headers: { 'Cookie': sid }
                    });
                });
            });
        });

    });

});