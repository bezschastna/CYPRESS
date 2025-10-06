/// <reference types="cypress" />

describe('API tests', () => {

    it.only("GET API testing Using Cypress API Plugin", () => {
        cy.request("GET", "https://qauto.forstudy.space/api/cars/brands").should((response) => {
            expect(response.status).to.eq(200);
        });
    });

    it('Get all brands [/cars/brands]', () => {
        cy.request('/api/cars/brands').then((response) => {
            const brands = response.body.data;
            cy.log(JSON.stringify(brands));

            // Option 1 - expect
            expect(response.status).to.eq(200);
            expect(brands.length).to.eq(5);

            // Option 2 - wrap
            cy.wrap(response.status).should('eq', 200);
            cy.wrap(brands).should('have.length', 5);
        })
        // Option 3 - its
        cy.request('/api/cars/brands')
            .its('status').should('eq', 200);
    })

    it.only('Auth as user [/auth/signin]', () => {
        cy.request('POST', 'api/auth/signin', {
            'email': 'bezschastna.yuliia+8@gmail.com',
            'password': '123456hU',
            'remember': false
        }).then((response) => {
            const token = String(response.headers['set-cookie']).split(';')[0];

            expect(response.status).to.eq(200);
            expect(token).to.contain('sid');
        })
    })

    context('Private requests', () => {
        let sid;
        before(() => {
            cy.request('POST', 'api/auth/signin', {
                'email': 'bezschastna.yuliia+8@gmail.com',
                'password': '123456hU',
                'remember': false
            }).then((response) => {
                sid = String(response.headers['set-cookie']).split(';')[0];

                expect(response.status).to.eq(200);
                expect(sid).to.contain('sid');
            })
        })

        it('Add AUDI TT to user [/cars]', () => {
            cy.request({
                method: 'POST',
                url: 'api/cars',
                body: {
                    'carBrandId': 1,
                    'carModelId': 1,
                    'mileage': 122,
                     "remember": false

                },
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                expect(response.status).to.eq(201);
                expect(response.body.data.brand).to.eq('Audi');
                expect(response.body.data.model).to.eq('TT');
            })
        })

        it('Add BMW 3 to user [/cars]', () => {
            cy.request({
                method: 'POST',
                url: 'api/cars',
                body: {
                    'carBrandId': 2,
                    'carModelId': 6,
                    'mileage': 122
                },
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                expect(response.status).to.eq(201);
                expect(response.body.data.brand).to.eq('BMW');
                expect(response.body.data.model).to.eq('3');
            })
        })

        it('Add Ford Fiesta to user [/cars]', () => {
            cy.request({
                method: 'POST',
                url: 'api/cars',
                body: {
                    'carBrandId': 3,
                    'carModelId': 11,
                    'mileage': 122
                },
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                expect(response.status).to.eq(201);
                expect(response.body.data.brand).to.eq('Ford');
                expect(response.body.data.model).to.eq('Fiesta');
            })
        })

        it('Add Porsche 911 to user [/cars]', () => {
            cy.request({
                method: 'POST',
                url: 'api/cars',
                body: {
                    'carBrandId': 4,
                    'carModelId': 16,
                    'mileage': 122
                },
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                expect(response.status).to.eq(201);
                expect(response.body.data.brand).to.eq('Porsche');
                expect(response.body.data.model).to.eq('911');
            })
        })

        it('Add Fiat Palio to user [/cars]', () => {
            cy.request({
                method: 'POST',
                url: 'api/cars',
                body: {
                    'carBrandId': 5,
                    'carModelId': 19,
                    'mileage': 122
                },
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                expect(response.status).to.eq(201);
                expect(response.body.data.brand).to.eq('Fiat');
                expect(response.body.data.model).to.eq('Palio');
            })
        })

        it('Get user cars [/cars]', () => {
            cy.request({
                method: 'GET',
                url: 'api/cars',
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                expect(response.status).to.eq(200);
            })
        })
        it('Delete last car[/cars]', () => {
            let carId;
            cy.request({
                method: 'GET',
                url: 'api/cars',
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                cy.log(JSON.stringify(response.body.data[0].id))
                carId = response.body.data[0].id;

                cy.request({
                    method: 'DELETE',
                    url: `api/cars/${carId}`,
                    headers: {
                        'Cookie': sid
                    }

                }).then((response) => {
                    cy.log(carId);
                    expect(response.status).to.eq(200);
                })
            })
        })

        after(() => {
            cy.request({
                method: 'GET',
                url: 'api/cars',
                headers: {
                    'Cookie': sid
                }

            }).then((response) => {
                let carList = response.body.data;
                carList.forEach((car) => {

                    cy.request({
                        method: 'DELETE',
                        url: `api/cars/${car.id}`,
                        headers: {
                            'Cookie': sid
                        }

                    }).then((response) => {
                        expect(response.status).to.eq(200);
                    })

                })
                cy.log(JSON.stringify(carList));
            })
        })
    })
})