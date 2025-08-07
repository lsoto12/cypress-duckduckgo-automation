/**
 * @description Test Suite for DuckDuckGo Search Functionality
 */

import DuckDuckGoPage from "./pages/duckDuckGoPage";

describe("DuckDuckGo Search Functionality", () => {
  // Test data in one place
  const testData = {
    validSearchTerms: {
      basic: "Cypress Testing",
      programming: "JavaScript automation",
      withSpecialChars: "Node.js & TypeScript",
    },
    timeouts: {
      search: 10000,
      navigation: 5000,
    },
  };

  beforeEach(() => {
    // Set viewport for consistent testing
    cy.viewport(1280, 720);

    // Visit home page
    DuckDuckGoPage.visit();

    // Verify we're on the correct page before starting
    cy.url().should("eq", "https://duckduckgo.com/");
  });

  describe("Valid Search Functionality", () => {
    /**
     * Test: Valid search returns visible results
     * Priority: High
     * Test Data: "Cypress Testing"
     */
    it("should perform a valid search and display results", () => {
      // Arrange
      const searchQuery = testData.validSearchTerms.basic;

      // Act
      DuckDuckGoPage.search(searchQuery).waitForSearchResults();

      // Assert
      DuckDuckGoPage.verifyOnSearchResultsPage().verifySearchResultsDisplayed();

      // Verify URL contains search query
      cy.url().should("include", searchQuery.split(" ").join("+"));

      // Verify search input retains the query
      DuckDuckGoPage.getSearchInput().should("have.value", searchQuery);
    });

    /**
     * Test: Multiple results are displayed
     * Priority: Medium
     * Test Data: "JavaScript automation"
     */
    it("should display multiple relevant search results", () => {
      // Arrange
      const searchQuery = testData.validSearchTerms.programming;

      // Act
      DuckDuckGoPage.search(searchQuery);

      // Assert - verify minimum number of results
      DuckDuckGoPage.getSearchResults()
        .should("have.length.gte", 5)
        .each(($result) => {
          // Verify each result is visible and has content
          cy.wrap($result).should("be.visible").and("not.be.empty");
        });
    });

    it("should handle special characters in search query", () => {
      // Arrange
      const searchQuery = testData.validSearchTerms.withSpecialChars;

      // Act & Assert - should not throw error
      DuckDuckGoPage.search(searchQuery)
        .waitForSearchResults()
        .verifySearchResultsDisplayed();
    });
  });

  describe("Search Result Navigation", () => {
    /**
     * Test: Verify external URLs in search results
     * Priority: High
     * Validates: href attributes point to external sites
     */
    it("should have valid external URLs in search results", () => {
      // Arrange
      const searchQuery = testData.validSearchTerms.basic;

      // Act
      DuckDuckGoPage.search(searchQuery).waitForSearchResults();

      // Assert - verify first 3 results have valid external URLs
      for (let i = 0; i < 3; i++) {
        DuckDuckGoPage.getResultLinkHref(i)
          .should("not.be.empty")
          .and("not.include", "duckduckgo.com")
          .then((href) => {
            // Verify it's a valid URL format
            expect(href).to.match(/^(https?:\/\/|\/\/)/);
          });
      }
    });

    /**
     * Test: Search result links are clickable
     * Priority: High
     * Validates: Link element properties
     */
    it("should verify search result links are clickable", () => {
      // Arrange
      const searchQuery = testData.validSearchTerms.basic;

      // Act
      DuckDuckGoPage.search(searchQuery).waitForSearchResults();

      // Assert - verify link properties without clicking
      DuckDuckGoPage.getFirstResultLink()
        .should("be.visible")
        .and("not.be.disabled")
        .and("have.prop", "tagName", "A");

      // Verify href attribute separately
      DuckDuckGoPage.getFirstResultLink()
        .should("have.attr", "href")
        .and("not.be.empty");
    });
  });
});
