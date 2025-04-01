import { expect } from 'chai';
import {getAccessToken, getCompanyId, getBaseUrl, getUserId } from '../Globals.js';

describe("Get Customer By ID", function(){

    let response, customer, customerIdToCheck;

    before(async function() {
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };
        response = await fetch(`${getBaseUrl()}v1/customers/${getUserId()}`, options);

        customer = await response.json();

        customerIdToCheck = customer.data.id;
        //console.log(customer.data.fields);
        
    });

    it('Return status 200', function(){
        expect(response.status).to.equal(200);
    });

    it("Customer is not null", function(){
        expect(customer).to.not.be.null;
    });

    it('Returns object', function(){
        expect(customer).to.be.an('object');
    });

    it('Customer ID is correct', function(){
        expect(customer.data.id).to.equal(getUserId());
    })
});