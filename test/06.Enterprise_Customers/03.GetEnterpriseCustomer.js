import {expect} from 'chai';
import {getAccessToken, getBaseUrl, getEnterpriseId, getEnterpriseCustomerId} from '../Globals.js';

describe('Get enterprise customer', function(){

    let response, enterpriseCustomer;
    this.timeout(5000);

    before(async ()=>{

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/${getEnterpriseCustomerId()}`, options);
        enterpriseCustomer = await response.json();
    })

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(enterpriseCustomer).to.not.be.null;
    });

    it('Enterprise customer ID exists', function(){
        expect(enterpriseCustomer.data.id).to.not.be.null;
    });

    it('Customer fields property exists', function(){
        expect(enterpriseCustomer.data).to.have.property('fields');
    });

});