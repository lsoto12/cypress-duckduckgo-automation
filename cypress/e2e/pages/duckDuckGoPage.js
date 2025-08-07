// Page Object following best practices
class DuckDuckGoPage {
  // Selectors as constants for maintainability
  selectors = {
    searchInput: 'input[name="q"]',
    searchInputAlt: "#search_form_input",
    searchResults: '[data-testid="result"]',
    firstResultLink: '[data-testid="result-title-a"]',
    resultsContainer: '[data-testid="results"]',
  };

  // URL constants, could be also in a .dev file, for the scope of the project will remain here
  urls = {
    home: "https://duckduckgo.com/",
  };

  visit() {
    cy.visit(this.urls.home);
    return this;
  }

  getSearchInput() {
    // Use multiple selectors for robustness
    return cy
      .get(`${this.selectors.searchInput}, ${this.selectors.searchInputAlt}`)
      .first()
      .should("exist");
  }

  search(query) {
    if (!query) {
      throw new Error("Search query cannot be empty");
    }

    this.getSearchInput().clear().type(query).should("have.value", query);

    // Submit search
    this.getSearchInput().type("{enter}");

    // Wait for navigation to complete
    cy.url().should("include", "q=");

    return this;
  }

  getSearchResults() {
    return cy.get(this.selectors.searchResults);
  }

  waitForSearchResults() {
    this.getSearchResults().should("exist").and("have.length.greaterThan", 0);
    return this;
  }

  getFirstResultLink() {
    return cy.get(this.selectors.firstResultLink).first();
  }

  getResultLinkByIndex(index = 0) {
    return cy.get(this.selectors.firstResultLink).eq(index);
  }

  verifySearchResultsDisplayed() {
    this.getSearchResults()
      .should("be.visible")
      .and("have.length.greaterThan", 0);
    return this;
  }

  verifyOnSearchResultsPage() {
    cy.url().should("include", "q=");
    cy.url().should("include", "duckduckgo.com");
    return this;
  }

  getResultLinkHref(index = 0) {
    return this.getResultLinkByIndex(index).invoke("attr", "href");
  }
}

// Export singleton instance
export default new DuckDuckGoPage();
