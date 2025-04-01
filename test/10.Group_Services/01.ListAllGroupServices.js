import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId } from '../Globals.js';

describe('List all group services', function(){

    let response, groupServices;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/group-services`, options);
        groupServices = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Data array exists in the response', function(){
        expect(groupServices).to.have.property("data");
    });

    it('Check the Group Service ID exists if there is 1 or more Group Services', function(){
        if(groupServices.data.length > 0){
            expect(groupServices.data[0]).to.have.property("id");
        }else{
            console.log("There are no Group Services in the company");
            
        }
    }
    );
});