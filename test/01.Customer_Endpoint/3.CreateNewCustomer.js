import { expect } from 'chai';
import { getAccessToken, getCompanyId, getBaseUrl, setUserId } from '../Globals.js';

describe("Create new customer", function(){

    let response, customer, customerId;

    before(async function(){
        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            },
            body: JSON.stringify({
                "customfields": [
                    {
                        "id": "67458a745fd82371b8033d39",
                        "value": "TestVSC3"
                    },
                    {
                        "id": "67458a745fd82371b8033d3f",
                        "value": "LastNameVSC2"
                    },
                    {
                        "id": "67458a745fd82371b8033d38",
                        "value": "testapi@mail.com"
                    }
                ]
            })
        };
        
        response = await fetch(`${getBaseUrl()}v1/customers`, options);
        customer = await response.json();
        //console.log('Response body:', customer);
        customerId = customer.data.id;
        
        setUserId(customerId);
    });
        
    it('Return status 200', function(){
        expect(response.status).to.equal(200);
    });
    it('Returns object', function(){
        expect(customer).to.be.an('object');
    });
    it("Customer object not null", function(){
        expect(customer).is.not.null;
    });
    it("First name correct", function(){
        expect(customer.data.firstName).to.equal("TestVSC3")
    });
    it("Last Name correct", function(){
        expect(customer.data.lastName).to.equal("LastNameVSC2")
    });
    it("Email is correct", function(){
        expect(customer.data.email).to.equal("testapi@mail.com")
    });
});

