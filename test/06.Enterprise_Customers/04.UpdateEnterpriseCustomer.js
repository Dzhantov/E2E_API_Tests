import { expect} from 'chai';
import { getAccessToken, getBaseUrl, getEnterpriseId, getEnterpriseCustomerId } from '../Globals.js';

describe('Update enterprise customer', function(){

    let response, updatedEnterpriseCustomer;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            },
            body: JSON.stringify({
                "customfields": [
                    {
                        "id": "6744ceba78a08f1717acdbb1",
                        "value": "First Name Edited"
                    }
                ]
            })
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/${getEnterpriseCustomerId()}`, options);
        updatedEnterpriseCustomer = await response.json();
        //console.log("Updated Enterprise Customer: ", updatedEnterpriseCustomer);
        
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(updatedEnterpriseCustomer).to.not.be.null;
    });

    it('Enterprise customer ID exists', function(){
        expect(updatedEnterpriseCustomer.data.id).to.not.be.null;
    });

    it("Customer's first name as expected", function(){
        expect(updatedEnterpriseCustomer.data.firstName).to.equal('First Name Edited');
    });

    it("Customer's last name is as expected", function(){
        expect(updatedEnterpriseCustomer.data.lastName).to.equal('API Tests');
    });
});
