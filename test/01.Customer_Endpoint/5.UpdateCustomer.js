import { expect } from 'chai';
import { getAccessToken, getCompanyId, getBaseUrl, getUserId } from '../Globals.js';

describe("Update Customer", function(){

    let response, updatedCustomer, updatedFirstName;

    this.timeout(5000);

    before(async function () {
        //console.log("Customer ID:", getUserId());
        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            },
            body: JSON.stringify({
                "customfields": [
                    {
                        "id": "67458a745fd82371b8033d39",
                        "value": "TestVSC3Edited"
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

        response = await fetch(`${getBaseUrl()}v1/customers/${getUserId()}`, options);
        updatedCustomer = await response.json();
        updatedFirstName = updatedCustomer.data.firstName;
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Returns object', function(){
        expect(updatedCustomer).to.be.an('object');
    });

    it("Customer object not null", function(){
        expect(updatedCustomer).is.not.null;
    });

    it("First name updated correctly", function(){
        expect(updatedCustomer.data.firstName).to.equal("TestVSC3Edited")
    });
});