describe('Verification of Sign Up/Log In Functionality', () => {
  beforeEach(() => {
    cy.visit('https://login.yola.com/');
  });

it('Verify page title', () => {
    cy.get('div.ws-ui-heading--heading-2').invoke('text').then((text)=>{
        cy.wrap(text).should('contains', 'Welcome back')
    })
  });

  it ('Verify description of the page', () => {
    cy.get('div.ws-ui-heading--heading-2').next('p').invoke('text').then((text)=>{
        cy.wrap(text).should('contains', 'Please enter your details')
    })
  });

  it ('Verify placeholder text for email input', () => {
  cy.get('#email')
    .should('have.attr', 'placeholder', 'Enter your email');
});

  it ('Verify placeholder text for password input', () => {
  cy.get('#password')
    .should('have.attr', 'placeholder', 'Enter your password');
});

it ('Verify name of Log in button', () => {
cy.get('button.ws-ui-action-button').invoke('text').then ((text) => {
    cy.wrap(text).should('contains','Log in')
})
})

it('Verify possibility to open signup page', () => {
    cy.contains('Sign up!').click();
    cy.get('div.ws-ui-heading--heading-2').invoke('text').then((text) => {
      cy.wrap(text).should('contains', 'Get started');
    });
  });
});

