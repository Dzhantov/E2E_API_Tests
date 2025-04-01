import { expect } from 'chai';
import { getAccessToken, getCompanyId, getBaseUrl } from '../Globals.js';

describe("Get All Customers", function() {

    let response, customers;

    before(async function() {
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/customers?page=1&limit=20&sort=name&sort_type=asc`, options);
        customers = await response.json();
        //console.log(customers);
        
    });

    it('Return status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Returns object', function(){
        expect(customers).to.be.an('object');
    });

    it('Should have "data" array of customers', function(){
        expect(customers.data).to.be.an('array');
    });

    it("data array is not null", function(){
        expect(customers.data).to.not.be.null;
    });
});


