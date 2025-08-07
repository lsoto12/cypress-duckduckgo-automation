# DuckDuckGo Search Automation

Automated tests for DuckDuckGo search functionality using Cypress.

## Prerequisites

- Node.js (v14+)
- npm

## Installation

Open a terminal (Mac) or PowerShell/CMD (Windows) and run:

```bash
# Clone the repository
git clone <your-repo-url>
cd cypress-duckduckgo-automation

# Install dependencies
npm install
```

## Running Tests

```bash
# Open Cypress Test Runner (Interactive)
npm run cy:open

# Run tests in terminal (Headless)
npm run cy:run

# Run with Chrome browser visible
npm run cy:run:chrome
```

## Project Structure

```
cypress/
├── e2e/
│   ├── pages/
│   │   └── duckDuckGoPage.js    # Page Object
│   └── DuckSearch.cy.js         # Test file
├── support/
│   ├── commands.js              # Custom commands
│   └── e2e.js                   # Support file
└── cypress.config.js            # Configuration
```

## Test Cases

1. **Valid Search** - Verifies search returns results
2. **Multiple Results** - Confirms multiple results display
3. **Special Characters** - Tests search with special characters
4. **URL Validation** - Verifies result links are valid
5. **Link Properties** - Confirms links are clickable

## package.json Scripts (you can run them from terminal)

```json
{
  "name": "cypress-duckduckgo-automation",
  "version": "1.0.0",
  "scripts": {
    "cy:open": "cypress open",
    "cy:run": "cypress run",
    "cy:run:chrome": "cypress run --browser chrome --headed",
    "test": "cypress run"
  },
  "devDependencies": {
    "cypress": "^13.6.0"
  }
}
```

## Troubleshooting

**Tests timing out?**

- Check internet connection
- Increase timeout in `cypress.config.js`

**Element not found?**

- DuckDuckGo may have updated their site
- Update selectors in `duckDuckGoPage.js`

**Installation issues?**

```bash
rm -rf node_modules package-lock.json
npm install
```

## Results

- **Screenshots** (on failure): `cypress/screenshots/`
- **Videos**: `cypress/videos/`

---
