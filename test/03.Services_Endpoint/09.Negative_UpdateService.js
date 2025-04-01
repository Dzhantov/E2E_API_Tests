import { expect } from "chai";
import path from 'path';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Negative Test Update Service with wrong ID', function(){

    let response, service;
    let Globals;

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));   

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            },
            body: JSON.stringify({
                "name": "Updated Service",
                "price": 100
            })
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/services/11111111111111111111`, options);
        service = await response.json();
        //console.log("Response: ", service);
        
    })  

    it('Return status 404', function(){
        expect(response.status).to.equal(404);
    });

    it('Response message is correct - Not Found', function(){
        expect(service.name).to.equal("NotFound");
    });
});