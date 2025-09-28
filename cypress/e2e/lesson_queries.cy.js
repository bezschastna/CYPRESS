describe("queries", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("type", () => {
    cy.contains("Sign In").click();
    cy.get("#signinEmail").type("example@gmail.com");
    cy.get("#signinEmail").clear();
    cy.get("#signinEmail").type(
      "text@gmail.com{backspace}{backspace}{backspace}",
      { delay: 200 }
    );
  });

  it("focus, blur", () => {
    cy.contains("Sign In").click();
    cy.get("#signinEmail").focus();
    cy.get("#signinEmail").blur();
  });

  it("go", () => {
    cy.contains("Guest log in").click();
    cy.url().should("include", "/panel/garage");
    cy.go("back");
    cy.go("forward");
  });
});

it("select", () => {
  cy.visit("https://www.globalsqa.com/demo-site/select-dropdown-menu/");
  cy.get("select").select("KEN");
  cy.get("select").select("Italy");
  cy.get("select").select(3);
  cy.get("select").should("have.value", "DZA");
});

it("checkbox", () => {
  cy.visit("https://www.tutorialspoint.com/selenium/practice/check-box.php");
  cy.get("#c_bs_1").check();
  cy.get("#c_bs_1").should("be.checked");
  cy.get("#c_bs_1").uncheck();
  cy.get("#c_bs_1").should("not.be.checked");
});

it("radio button", () => {
  cy.visit("https://www.tutorialspoint.com/selenium/practice/radio-button.php");
  cy.get("[value=igottwo]").check();
  cy.get("#check b").should("have.text", "Yes");
  cy.get("[value=igotthree]").check();
  cy.get("#check1 b").should("have.text", "Impressive");
  cy.get("[value=igottwo]").should("not.be.checked");
  cy.get("[value=igotthree]").should("be.checked");
});

describe("Tables", () => {
  beforeEach(() => {
    cy.visit("https://www.tutorialspoint.com/selenium/practice/webtables.php");
  });

  it("Verify number of columns by default", () => {
    cy.get("thead th").should("have.length", 7);
  });

  it("Verify headers of columns", () => {
    const headerNames = [
      "First Name",
      "Last Name",
      "Age",
      "Email",
      "Salary",
      "Department",
      "Action",
    ];
    // cy.get('thead th').each(($header, index) => {
    //     cy.wrap($header).invoke('text').then((text) => {
    //         cy.log(text);
    //     });
    cy.get("thead th").each(($header, index) => {
      cy.wrap($header).invoke("text").should("eq", headerNames[index]);
    });
  });

  it("Verify number of rows by default", () => {
    cy.get("table tr").should("have.length", 6);
  });

  it("Verify removing of row", () => {
    cy.get("table tr").should("have.length", 6);
    cy.get('[title="delete"]').first().click();
    cy.get("table tr").should("have.length", 5);
  });

  it("Test sum", () => {
    let sum = 0;
    cy.get("tbody td:nth-child(5)").each(($cell, index) => {
      cy.wrap($cell)
        .invoke("text")
        .then((salary) => {
          sum += Number(salary);
          if (index === 4) {
            expect(sum).to.eq(38000);
          }
        });
    });
  });
});
