/// <reference types="cypress" />

describe('Tests using Cypress API Plugin', () => {

    it('Verify amount of models is 23', () => {
        cy.api('GET', 'https://qauto.forstudy.space/api/cars/models').should((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.data.length).to.eq(23);
        });
    });

    context('Private requests', () => {

        let sid;
        let newEmail;
        const name = 'test';
        const lastName = 'qa';

        beforeEach(() => {

            newEmail = `bezschastna.yuliia+${Date.now()}@gmail.com`;

            cy.api('POST', 'https://qauto.forstudy.space/api/auth/signup', {
                name: name,
                lastName: lastName,
                email: newEmail,
                password: 'Qwerty12345',
                repeatPassword: 'Qwerty12345'
            }).then((response) => {
                expect(response.status).to.eq(201);
                cy.log(newEmail);
            });

            cy.api('POST', 'https://qauto.forstudy.space/api/auth/signin', {
                email: newEmail,
                password: 'Qwerty12345',
                remember: false
            }).then((response) => {
                expect(response.status).to.eq(200);
                sid = String(response.headers['set-cookie']).split(';')[0];
                cy.log(String(sid));
            });
        });

        it("Verify user profile data", () => {
            cy.api({
                method: 'GET',
                url: 'https://qauto.forstudy.space/api/users/profile',
                headers: {
                    Cookie: sid
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.status).to.eq('ok');
                expect(response.body.data.userId).to.exist;
                expect(response.body.data.photoFilename).to.eq('default-user.png');
                expect(response.body.data.name).to.eq(name);
                expect(response.body.data.lastName).to.eq(lastName);
            });
        });

        it('Change user profile data', () => {
            cy.api({
                method: 'PUT',
                url: 'https://qauto.forstudy.space/api/users/profile',
                headers: {
                    Cookie: sid
                },
                body: {
                    'photo': 'user-1621352948859.jpg',
                    'name': 'John',
                    'lastName': 'Dou',
                    'dateBirth': '2021-03-17T15:21:05.000Z',
                    'country': 'Ukraine'
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.status).to.eq('ok');
                expect(response.body.data.name).to.eq('John');
                expect(response.body.data.lastName).to.eq('Dou');
                expect(new Date(response.body.data.dateBirth).toISOString()).to.eq('2021-03-17T15:21:05.000Z');
                expect(response.body.data.country).to.eq('Ukraine');
            });
        });

        afterEach(() => {
            cy.api({
                method: 'DELETE',
                url: 'https://qauto.forstudy.space/api/users',
                headers: {
                    Cookie: sid
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.status).to.eq('ok');
            });
        });
    });
});







