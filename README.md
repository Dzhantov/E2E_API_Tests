> **Note:** All project URLs, IDs, and credentials shown in this repository are fictional test values, The previous removed ids were similar by structure to real ids which ccaused a confusion, now it is clear that all hardcoded values are for testing purposes only (not valid). The API URL uses a reserved .invalid domain and cannot reach a real service.

<<<<<<< HEAD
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

Dependencies: Installed app on the company used for testing, in draft mode with configured webhooks.

!!!!!   NOTE: For some of the tests there are hardcoded IDs such as company ID, enterprise ID etc in the Global.js file. Before runing the tests, make sure to reaplce them with valid IDs related to the app and enterprise that are used for testing. 

All data (created resources, users, companies, branches) required for the tests, is deleted after the execution of the tests 

Commands: 
npm test (with the current configuration of the package.json() file)  
=======
# E2E_API_Tests
E2E API automation tests with JavaScript and Mocha/Chai for assertions
>>>>>>> f3fb5e7f8b8f31b1177ecae57e796f24d0d3c60d
