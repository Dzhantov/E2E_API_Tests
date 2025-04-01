import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Retrieve a Service', function(){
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
        response = await fetch(`${Globals.getBaseUrl()}v1/services/${Globals.getServiceId()}?with_full_attributes=true`, options);
        service = await response.json();
    })

    it('Return status 200', function(){
        expect(response.status).to.equal(200);
    }); 

    it('Response is correct type - object', function(){
        expect(service).to.be.an('object');
    });

    it('Response is not null', function(){
        expect(service).to.not.be.null;
    })

    it('Service ID is as expected', function(){
        expect(service.data.id).to.equal(Globals.getServiceId());
    });
});