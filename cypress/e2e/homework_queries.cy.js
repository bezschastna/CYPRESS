describe("queries", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("get", () => {
    cy.get("a");
  });

  it("contains", () => {
    cy.contains("a", "Home");
  });

  it("contains", () => {
    cy.contains(".header-link", "About").click();
  });

  it("first", () => {
    cy.get("a").first().click();
  });

  it("find", () => {
    cy.get(".hero-descriptor").find("button").contains("Sign up").click();
  });

  it("get", () => {
    cy.get(".hero-descriptor button.hero-descriptor_btn").click();
  });

  it("children", () => {
    cy.get("div.contacts_socials").children();
  });

  it("children", () => {
    cy.get("div.contacts_socials").children("a").children(".icon-linkedin");
  });

  it("children", () => {
    cy.get("div.contacts_socials > a.socials_link");
  });

  it("parent", () => {
    cy.get("a.socials_link").parent();
  });

  it("eq", () => {
    cy.get("button").eq(2);
  });

  it("within", () => {
    cy.get("div.hero-descriptor").contains("Sign up").click();
    cy.get("div.modal-content").within(() => {
      cy.get("button.close").click();
    });
  });

  it("within", () => {
    cy.get("div.contacts_socials").within(() => {
      cy.get("span.icon-instagram").click();
    });
  });

  it("filter", () => {
    cy.get("button").filter(".header_signin").click();
    cy.get(".modal-content").within(() =>
      cy.get(".btn-link").contains("Registration").click()
    );
  });

  it("wrap", () => {
    cy.get("div.align-items-md-start>h2")
      .invoke("text")
      .then((text) => {
        cy.wrap(text).should("contains", "Contacts");
      });
  });

  it("wrap", () => {
    cy.get("div.hero-descriptor button.btn-primary")
      .invoke("text")
      .then((text) => {
        cy.wrap(text).should("contains", "Sign up");
      });
  });

  it("each", () => {
    cy.contains("Sign up").click();
    cy.get("input").each(($item, index, $list) => {
      cy.wrap($item).click();
    });
  });
});
