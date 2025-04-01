import { expect } from "chai";
import { getAccessToken, getBaseUrl, getEnterpriseId } from "../Globals.js";

describe('List all enterprise customers', function(){

    let response, enterpriseCustomers;
    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers`, options);
        enterpriseCustomers = await response.json();
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(enterpriseCustomers).to.not.be.null;
    });

    it('Total property exists', function(){
        expect(enterpriseCustomers).to.have.property('total');
    });

    it('Data property exists', function(){
        expect(enterpriseCustomers).to.have.property('data');
    });

    it('Data property is not null', function(){
        expect(enterpriseCustomers.data).to.not.be.null;
    });
});