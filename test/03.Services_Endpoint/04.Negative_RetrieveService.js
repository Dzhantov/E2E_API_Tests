import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Negative Test Retrieve a Service With Wrong service ID', function(){
    let response, service;
    let Globals;

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));   

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/services/11111111111111111111?with_full_attributes=true`, options);
        service = await response.json();
        //console.log("Response: ", service);
        
    })

    it('Return status 404', function(){
        expect(response.status).to.equal(404);
    }); 

    it('Response name is correct - Not Found', function(){
        expect(service.name).to.equal("NotFound");
    });
});