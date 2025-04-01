import { expect} from 'chai';
import { getAccessToken, getBaseUrl, getEnterpriseId, setEnterpriseCustomerId } from '../Globals.js';

describe('Create enterprise customer', function(){

    let response, createdEnterpriseCustomer;
    let random = Math.floor(Math.random())* 10000;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            },
            body: JSON.stringify({
                "external_id": `Ext${random}`,
                "customfields": [
                  
                    {
                        "id": "6744ceba78a08f1717acdbb1",
                        "value": `Global Customer`
                    },
                    {
                        "id": "6744ceba78a08f1717acdbb2",
                        "value": `API Tests`
                    },
                    {
                        "id": "6744cebb78a08f1717acdbb3",
                        "value": `testapi${random}l@mail.com`
                    },
                    { 
                        "id": "6744cebb78a08f1717acdbb4", 
                        "value": "{\"number\":\"123456789\",\"country\":\"DE\"}"
                    }
                ]
            })
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers`, options);
        createdEnterpriseCustomer = await response.json();
        //console.log("Created Enterprise Customer: ", createdEnterpriseCustomer);
        
        setEnterpriseCustomerId(createdEnterpriseCustomer.data.id);
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(createdEnterpriseCustomer).to.not.be.null;
    });

    it('Enterprise customer ID exists', function(){
        expect(createdEnterpriseCustomer.data.id).to.not.be.null;
    });

    it("Customer's first name as expected", function(){
        expect(createdEnterpriseCustomer.data.firstName).to.equal('Global Customer');
    });

    it("Customer's last name is as expected", function(){
        expect(createdEnterpriseCustomer.data.lastName).to.equal('API Tests');
    });
});
