describe("queries", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("cy.get()", () => {
    cy.get("h1");
    cy.get("img");
  });

  it("cy.contains()", () => {
    cy.contains("button", "Sign In");
  });

  it("cy.find ()", () => {
    cy.get("header").find("button");
  });

  it("cy.children ()", () => {
    cy.get(".header_right").children(".header_signin");
  });

  it("cy.parent ()", () => {
    cy.get(".header_signin").parent();
  });

  it("cy.parents", () => {
    cy.get(".header_signin").parents("header");
  });

  it("closest()", () => {
    cy.get("h1").closest("div");
  });

  context("Multiple elements", () => {
    it("within()", () => {
      cy.contains("Sign In").click();
      cy.get("div.modal-content").within(() => {
        cy.get("button");
      });
    });

    it("First,last", () => {
      cy.get(".socials_icon").first();
    });

    it("eq", () => {
      cy.get(".socials_icon").eq(0);
    });

    it("filter", () => {
      cy.get(".socials_icon").filter(".icon-instagram");
    });
  });

  it("invoke", () => {
    cy.get(".hero-descriptor_btn").invoke("hide");
    cy.wait(3000);
    cy.get(".hero-descriptor_btn").invoke("show");
  });

  it("then", () => {
    cy.get("h1")
      .invoke("text")
      .then((text) => {
        cy.log(text);
      });
  });

  it("each", () => {
    cy.get("button").each(($item, index, $list) => {
      cy.log(index);
      cy.wrap($item).click();
    });
  });

  it("each", () => {
    cy.contains("Sign In").click();
    cy.get("input").each(($item, index, $list) => {
      cy.wrap($item).click();
    });
  });

  it("each", () => {
    cy.get(".socials_icon").each(($item, index, $list) => {
      cy.wrap($item).should("have.class", "icon");
    });
  });

  it("aliases", () => {
    cy.contains("Sign In").click();
    cy.get(".close").click();
    cy.contains("Sign In").click();
  });

  it("aliases", () => {
    cy.contains("Sign In").as("signInButton");
    cy.get("@signInButton").click();
    cy.get(".close").click();
    cy.get("@signInButton").click();
  });
});
