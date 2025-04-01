import { expect } from 'chai';
import { getAccessToken, getCompanyId, getBaseUrl, getResourceId, getServiceId } from '../Globals.js';

describe("Retrieve Service Availability", function() {
    
    let response, serviceAvailability;

    before(async function(){
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8'
            }
        };
        //console.log("Service ID:", getServiceId());
        //console.log("Resource ID:", getResourceId());

        response = await fetch(`${getBaseUrl()}v1/booker-services/availabilities?company_id=${getCompanyId()}&region=EUROPE&days[]=2025-12-19&days[]=2025-12-24&service_id=${getServiceId()}&resource_ids[]=${getResourceId()}&timezone=UTC`, options);
        serviceAvailability = await response.json();
    });
    
    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is correct type', function(){
        expect(serviceAvailability).to.be.an('object');
    });

    it('Service ID is as expected', function(){
        expect(serviceAvailability.data.service.id).to.equal(getServiceId());
    });

    it('Resource ID is as expected', function(){
        expect(serviceAvailability.data.resources[0].id).to.equal(getResourceId());
    });
});