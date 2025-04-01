import { expect } from 'chai';
import path from 'path';    
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Retrieve Service Booking Limit', function(){
    let response, serviceWithLimits;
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
        }

        response = await fetch(`${Globals.getBaseUrl()}v1/services/${Globals.getServiceId()}/booking-limit?days[]=2024-01-19&days[]=2024-01-20`, options);
        serviceWithLimits = await response.json();
        //console.log("Service with limits: ", serviceWithLimits);
        
    });

    it('Return status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(serviceWithLimits).to.not.be.null;
    });
})