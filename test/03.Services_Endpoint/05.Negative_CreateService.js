import { expect } from 'chai';
import { log } from 'console';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Negative Test Create a Service - Missing Body', function(){
    //Validation that the API returns a 400 status code when trying to create a service without a body - Empty Service cannnot
    //be created

    let response, newService;
    let Globals;

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));  

        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/services`, options);
        newService = await response.json(); 
        //console.log("Response: ", newService);
        
    });

    it('Returns status code 400(Bad Request)', function(){
        expect(response.status).to.equal(400);
    });
    it('Response message is correct', function(){
        expect(newService.error).to.equal("Some data in your request is missing or is wrong. Please check the array 'error' for detail information.");
    });
});

