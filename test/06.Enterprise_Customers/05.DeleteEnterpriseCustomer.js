import {expect} from 'chai';
import {getAccessToken, getBaseUrl, getEnterpriseId, getEnterpriseCustomerId} from '../Globals.js';

describe('Delete enterprise customer', function(){

    let response, deletedEntCustomer;
    this.timeout(5000);

    before(async ()=>{
        const options = {
            method: 'DELETE',
            headers:{
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/${getEnterpriseCustomerId()}`, options);
        deletedEntCustomer = await response.json();
        //console.log("Deleted Enterprise Customer: ", deletedEntCustomer);
        
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });
});