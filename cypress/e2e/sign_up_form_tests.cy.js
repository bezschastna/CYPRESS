describe("Sign up verification", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.contains('Sign up').click();
  })

  context('General verification', () => {

    it('Verify possibility to sign up with valid data', () => {
      cy.get('#signupName').type('Name');
      cy.get('#signupLastName').type('Lastname');
      cy.get('#signupEmail').type('bezschastna.yuliia+8@gmail.com');
      cy.get('#signupPassword').type('123456hU');
      cy.get('#signupRepeatPassword').type('123456hU');
      cy.contains('Register').click();
      cy.contains('h1', 'Garage').should('be.visible');
      cy.get('#userNavDropdown').should('be.visible');
    })

    it('Verify possibility of closing "Registration" dialog', () => {
      cy.get('button.close').click();
      cy.get('h4.modal-title').should('not.be.visible');
    })

    it('Verify it is impossible to sign up with an existing email', () => {
      cy.get('#signupName').type('Name');
      cy.get('#signupLastName').type('Lastname');
      cy.get('#signupEmail').type('bezschastna.yuliia+9@gmail.com');
      cy.get('#signupPassword').type('123456hU');
      cy.get('#signupRepeatPassword').type('123456hU');
      cy.contains('Register').click();
      cy.contains('Log out').click();
      cy.contains('Sign up').click();
      cy.get('#signupName').type('Name');
      cy.get('#signupLastName').type('Lastname');
      cy.get('#signupEmail').type('bezschastna.yuliia+9@gmail.com');
      cy.get('#signupPassword').type('123456hU');
      cy.get('#signupRepeatPassword').type('123456hU');
      cy.contains('Register').click();
      cy.get('p.alert.alert-danger').should('have.text', 'User already exists');
    })
  })

  context('Name field verification', () => {

    it('Verify there is no error message when entering 2 character in the "Name" field', () => {
      cy.get('#signupName').type('Na');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('not.have.class', 'is-invalid');
      cy.get('form > div.form-group:nth-of-type(1)').should('not.contain', 'Name has to be from 2 to 20 characters long');
    })

    it('Verify there is no error message when entering 20 character in the "Name" field', () => {
      cy.get('#signupName').type('NameNameNameNameName');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('not.have.class', 'is-invalid');
      cy.get('form > div.form-group:nth-of-type(1)').should('not.contain', 'Name has to be from 2 to 20 characters long');
    })

    it('Verify error message when entering 1 character in the "Name" field', () => {
      cy.get('#signupName').type('N');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('have.text', 'Name has to be from 2 to 20 characters long');
    })

    it('Verify error message when entering 21 character in the "Name" field', () => {
      cy.get('#signupName').type('NameNameNameNameNameN');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('have.text', 'Name has to be from 2 to 20 characters long');
    })

    it('Verify error message when  "Name" field is empty', () => {
      cy.get('#signupName').focus();
      cy.get('#signupName').blur();
      cy.get('#signupName').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('have.text', 'Name is required');
    })

    it('Verify error message when entering Cyrillic in the  "Name" field', () => {
      cy.get('#signupName').type('Юзер');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('have.text', 'Name is invalid');
    })

    it('Verify error message when entering symbols in the  "Name" field', () => {
      cy.get('#signupName').type('!@$%^&*');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('have.text', 'Name is invalid');
    })

    it('Verify there is no error message when entering internal spaces in the "Name" field', () => {
      cy.get('#signupName').type('Anna Maria');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('not.have.class', 'is-invalid');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('not.have.text', 'Name is invalid');
    })

    it('Verify error message when entering 1 character between spaces in the "Name" field', () => {
      cy.get('#signupName').type(' N ');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('have.text', 'Name has to be from 2 to 20 characters long');
    })

    it('Verify error message when entering spaces in the "Name" field', () => {
      cy.get('#signupName').type('     ');
      cy.get('#signupName').blur();
      cy.get('#signupName').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(1)').find('.invalid-feedback p').should('have.text', 'Name has to be from 2 to 20 characters long');
    })
  })

  context('Last name field verification', () => {

    it('Verify there is no error message when entering 2 character in the "Last name" field', () => {
      cy.get('#signupLastName').type('Ln');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify there is no error message when entering 20 character in the "Last name" field', () => {
      cy.get('#signupLastName').type('LastnameLastnameLast');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify error message when entering 1 character in the "Last name" field', () => {
      cy.get('#signupLastName').type('L');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(2)').find('.invalid-feedback p').should('have.text', 'Last name has to be from 2 to 20 characters long');
    })

    it('Verify error message when entering 21 character in the "Last name" field', () => {
      cy.get('#signupLastName').type('LastnameLastnameLastN');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(2)').find('.invalid-feedback p').should('have.text', 'Last name has to be from 2 to 20 characters long');
    })

    it('Verify error message when  "Last name" field is empty', () => {
      cy.get('#signupLastName').focus();
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(2)').find('.invalid-feedback p').should('have.text', 'Last name is required');
    })

    it('Verify error message when entering Cyrillic in the "Last name" field', () => {
      cy.get('#signupLastName').type('Прізвище');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(2)').find('.invalid-feedback p').should('have.text', 'Last name is invalid');
    })

    it('Verify there is no error message when entering internal spaces in the "Last name" field', () => {
      cy.get('#signupLastName').type('Miller Clark');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('not.have.class', 'is-invalid');
      cy.get('form > div.form-group:nth-of-type(2)').should('not.contain', 'Last name is invalid');
    })

    it('Verify error message when entering 1 character between spaces in the "Last name" field', () => {
      cy.get('#signupLastName').type(' l ');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(2)').find('.invalid-feedback p').should('have.text', 'Last name has to be from 2 to 20 characters long');
    })

    it('Verify error message when entering spaces in the "Last name" field', () => {
      cy.get('#signupLastName').type('   ');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(2)').find('.invalid-feedback p').should('have.text', 'Last name has to be from 2 to 20 characters long');
    })

    it('Verify error message when entering symbols in the  "Last name" field', () => {
      cy.get('#signupLastName').type('!@$%^&*');
      cy.get('#signupLastName').blur();
      cy.get('#signupLastName').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(2)').find('.invalid-feedback p').should('have.text', 'Last name is invalid');
    })
  })

  context('Email field verification', () => {

    it('Verify that email can contain exactly one @ symbol', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify that email can not contain @@ symbol', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@@gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that email can not start from @ symbol', () => {
      cy.get('#signupEmail').type('@bezschastna.yuliiagmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that email can not end with @ symbol', () => {
      cy.get('#signupEmail').type('bezschastna.yuliiagmail.com@');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that local-part can contain only allowed characters (letters, digits, ., _, -)', () => {
      cy.get('#signupEmail').type('bezschastna-yuliia+4_@gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify that local-part can not start  with a dot', () => {
      cy.get('#signupEmail').type('.bezschastna.yuliia@gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that local-part can not end with a dot', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@gmail.com.');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that local-part can not contain consecutive dots', () => {
      cy.get('#signupEmail').type('bezschastna..yuliia@gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that domain can not be without dots', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@gmailcom');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that domain parts can not contain characters other than letters, digits, and optional hyphens', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@gma#!il.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that domain parts can not start with a hyphen', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@-gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that domain parts can not end with a hyphen', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@gmail-.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that top-level domain can not have 1 letter', () => {
      cy.get('#signupEmail').type('yuliia.bezschastna@yola.c');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that email can not contain spaces in the local-part', () => {
      cy.get('#signupEmail').type('bezschastna yuliia@gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that email can not contain spaces in the domain part', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@ gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify error message when  "Email" field is empty', () => {
      cy.get('#signupEmail').focus();
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email required');
    })

    it('Verify that email can not contain Cyrillic characters in local-part ', () => {
      cy.get('#signupEmail').type('bezschastna.юлія@gmail.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    })

    it('Verify that email can contain Cyrillic characters in domain part (if IDN is supported)', () => {
      cy.get('#signupEmail').type('bezschastna.yuliia@меіл.com');
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify that email exceeding maximum allowed length (255 characters) is rejected', () => {
      const email = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@gmail.com';
      cy.get('#signupEmail').type(email);
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    });

    it('Verify that email with local-part exceeding maximum allowed length (65 characters) is rejected', () => {
      const email = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890abc@gmail.com';
      cy.get('#signupEmail').type(email);
      cy.get('#signupEmail').blur();
      cy.get('#signupEmail').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(3)').find('.invalid-feedback p').should('have.text', 'Email is incorrect');
    });
  });

  context('Password field verification', () => {

    it('Verify successful validation with 8 characters, capital and small letters in  "Password" field', () => {
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify successful validation with 15 characters, capital and small letters in  "Password" field ', () => {
      cy.get('#signupPassword').type('Ab1234567890123');
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify error message with 7 characters  in  "Password" field', () => {
      cy.get('#signupPassword').type('Ab12345');
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(4)').find('.invalid-feedback p').should('have.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
    })

    it('Verify error message with 16characters  in  "Password" field', () => {
      cy.get('#signupPassword').type('Ab12345678901234');
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(4)').find('.invalid-feedback p').should('have.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
    })

    it('Verify error message when "Password" field is empty', () => {
      cy.get('#signupPassword').focus();
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(4)').find('.invalid-feedback p').should('have.text', 'Password required');
    })

    it('Verify error  message when password is valid length but lacks a capital letter', () => {
      cy.get('#signupPassword').type('b1234567');
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(4)').find('.invalid-feedback p').should('have.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
    })

    it('Verify error  message when password is valid length but lacks a small letter', () => {
      cy.get('#signupPassword').type('A1234567');
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(4)').find('.invalid-feedback p').should('have.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
    })

    it('Verify error message when password is valid length but lacks a digit', () => {
      cy.get('#signupPassword').type('Aaaaaaaa');
      cy.get('#signupPassword').blur();
      cy.get('#signupPassword').should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(4)').find('.invalid-feedback p').should('have.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
    })

    it('Verify that entered characters in "Password" field are masked (shown as bullets)', () => {
      cy.get('#signupPassword').type('Aaaaaaaa');
      cy.get('#signupPassword').should('have.attr', 'type', 'password');
    })
  })

  context('Re-enter password field verification', () => {

    it('Verify no error message when passwords match and are valid', () => {
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').blur();
      cy.get('#signupRepeatPassword').should('not.have.class', 'is-invalid');
      cy.get('.invalid-feedback').should('not.exist');
    })

    it('Verify error message when "Re-enter password" field is empty', () => {
      cy.get('#signupRepeatPassword').focus();
      cy.get('#signupRepeatPassword').blur();
      cy.get('#signupRepeatPassword').should('be.visible');
      cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(5)').find('.invalid-feedback p').should('have.text', 'Re-enter password required');
    })

    it('Verify error message  when passwords do not match', () => {
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').type('Ab123457');
      cy.get('#signupRepeatPassword').blur();
      cy.get('#signupRepeatPassword').should('be.visible');
      cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(5)').find('.invalid-feedback p').should('have.text', 'Passwords do not match');
    })

    it('Verify error message when passwords only differ in case sensitivity', () => {
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').type('aB123456');
      cy.get('#signupRepeatPassword').blur();
      cy.get('#signupRepeatPassword').should('be.visible');
      cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(5)').find('.invalid-feedback p').should('have.text', 'Passwords do not match');
    })

    it('Verify error message with 7 characters in "Re-enter password" field', () => {
      cy.get('#signupRepeatPassword').type('Ab12345');
      cy.get('#signupRepeatPassword').blur();
      cy.get('#signupRepeatPassword').should('be.visible');
      cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(5)').find('.invalid-feedback p').should('have.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
    })

    it('Verify error message with 16characters in "Re-enter password" field', () => {
      cy.get('#signupRepeatPassword').type('Ab12345678901234');
      cy.get('#signupRepeatPassword').blur();
      cy.get('#signupRepeatPassword').should('be.visible');
      cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      cy.get('form > div.form-group:nth-of-type(5)').find('.invalid-feedback p').should('have.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
    })

    it('Verify that entered characters in "Re-enter password" field are masked (shown as bullets)', () => {
      cy.get('#signupRepeatPassword').type('Ab123456789012');
      cy.get('#signupRepeatPassword').should('have.attr', 'type', 'password');
    })
  })

  context('Register button', () => {

    it('Verify "Register" button is enabled when all fields are valid', () => {
      cy.get('#signupName').type('Yuliia');
      cy.get('#signupLastName').type('Bezschastna');
      cy.get('#signupEmail').type('bezschastna.yuliia@gmail.com');
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').type('Ab123456');
      cy.contains('Register').should('be.enabled');
    });

    it('Verify "Register" button is disabled initially when all fields are empty', () => {
      cy.contains('Register').should('be.disabled');
    });

    it('"Register" button is disabled when the "Last name" data is incorrect', () => {
      cy.get('#signupName').type('Yuliia');
      cy.get('#signupLastName').focus();
      cy.get('#signupEmail').type('bezschastna.yuliia@gmail.com');
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').type('Ab123456');
      cy.contains('Register').should('be.disabled');
    });

    it('"Register" button is disabled when the "Name" data is incorrect', () => {
      cy.get('#signupName').type('Юлія');
      cy.get('#signupLastName').type('Bezschastna');
      cy.get('#signupEmail').type('bezschastna.yuliia@gmail.com');
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').type('Ab123456');
      cy.contains('Register').should('be.disabled');
    });

    it('"Register" button is disabled when the "Email" data is incorrect', () => {
      cy.get('#signupName').type('Yuliia');
      cy.get('#signupLastName').type('Bezschastna');
      cy.get('#signupEmail').type('bezschastna.yuliia@@gmail.com');
      cy.get('#signupPassword').type('Ab123456');
      cy.get('#signupRepeatPassword').type('Ab123456');
      cy.contains('Register').should('be.disabled');
    });

    it('"Register" button is disabled when the "Password" and "Re-enter password" data is incorrect', () => {
      cy.get('#signupName').type('Yuliia');
      cy.get('#signupLastName').type('Bezschastna');
      cy.get('#signupEmail').type('bezschastna.yuliia@gmail.com');
      cy.get('#signupPassword').type('Ab12345');
      cy.get('#signupRepeatPassword').type('Ab12345');
      cy.get('#signupRepeatPassword').blur();
      cy.contains('Register').should('be.disabled');
    });

    it('Verify that "Register" button becomes enabled after correcting invalid data', () => {
      cy.get('#signupName').type('Yuliia');
      cy.get('#signupLastName').type('Bezschastna');
      cy.get('#signupEmail').type('bezschastna.yuliia+6@@gmail.com');
      cy.get('#signupPassword').type('123456hU');
      cy.get('#signupRepeatPassword').type('123456hU');
      cy.contains('Register').should('be.disabled');
      cy.get('#signupEmail').clear().type('bezschastna.yuliia@gmail.com');
      cy.get('#signupEmail').blur();
      cy.contains('Register').should('not.be.disabled');
    });

  })
}) 