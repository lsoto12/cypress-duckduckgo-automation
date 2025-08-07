// cypress/support/commands.js

// Custom command for waiting for page load
Cypress.Commands.add("waitForPageLoad", () => {
  cy.document().should((doc) => {
    expect(doc.readyState).to.equal("complete");
  });
});

// Custom command for safe clicking with retry
Cypress.Commands.add(
  "safeClick",
  { prevSubject: "element" },
  (subject, options = {}) => {
    const defaultOptions = {
      force: false,
      multiple: false,
      timeout: 10000,
      retries: 3,
    };

    const opts = { ...defaultOptions, ...options };

    return cy
      .wrap(subject)
      .should("be.visible")
      .should("not.be.disabled")
      .click(opts);
  }
);

// Custom command for handling external navigation
Cypress.Commands.add(
  "verifyExternalLink",
  { prevSubject: "element" },
  (subject) => {
    cy.wrap(subject)
      .should("have.attr", "href")
      .then((href) => {
        // Verify it's an external link
        expect(href).to.not.include(Cypress.config("baseUrl"));

        // Verify it's a valid URL
        expect(href).to.match(/^(https?:\/\/|\/\/)/);

        // Log for debugging
        cy.log(`External link verified: ${href}`);
      });
  }
);

// Custom command for search operations
Cypress.Commands.add("searchFor", (searchTerm) => {
  cy.get('input[name="q"], #search_form_input')
    .first()
    .should("be.visible")
    .clear()
    .type(searchTerm)
    .should("have.value", searchTerm)
    .type("{enter}");

  // Wait for search results
  cy.url().should("include", "q=");
});

// cypress/support/e2e.js

// Import commands
import "./commands";

// Global error handling
Cypress.on("uncaught:exception", (err, runnable) => {
  // Prevent Cypress from failing tests on uncaught exceptions from the app
  // Only for known, non-critical errors
  if (err.message.includes("ResizeObserver loop limit exceeded")) {
    return false;
  }
  // Let other errors fail the test
  return true;
});

// Before each test
beforeEach(() => {
  // Clear cookies and local storage
  cy.clearCookies();
  cy.clearLocalStorage();

  // Log test start
  cy.task("log", `Starting test: ${Cypress.currentTest.title}`);
});

// After each test
afterEach(() => {
  // Log test completion
  cy.task("log", `Completed test: ${Cypress.currentTest.title}`);
});
