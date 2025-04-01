E2E API Tests – TIMIFY 

 

Test Objective: Ensuring all API endpoints function as expected 

 

Scope of Testing: This plan focuses on API functional testing, including Create, Read, Update, and Delete (CRUD) operations for various endpoints. 

 

Test Strategy: 

Testing Types: 

Functional Testing: Validating that API endpoints behave as expected. 

End-to-End Testing: Ensuring complete workflows function correctly. 

 

Test tools: 

Mocha/Chai for automated tests and assertions in JavaScript 

 

Test environment:   

Environment: Staging 

Dependencies: Installed app on the company used for testing, in draft mode with configured webhooks 

All data (created resources, users, companies, branches) required for the tests, is deleted after the execution of the tests 

Commands: 
npm test (with the current configuration of the package.json() file)  