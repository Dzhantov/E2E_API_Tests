import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId } from '../Globals.js';

describe('List all group service categoeies', function(){

    let response, groupServiceCategories;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/group-services/categories`, options);
        groupServiceCategories = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(groupServiceCategories).to.not.be.null;
    });

    it('Data array exists in the response object', function(){
        expect(groupServiceCategories).to.have.property("data");
    });

    it('Checks the Group Service Category ID exists if there is 1 or more categories', function(){
        if(groupServiceCategories.data.length > 0){
            expect(groupServiceCategories.data[0]).to.have.property("id");
        }else{
            console.log("There are no Group Service Categories in the company");
        }
    });
});