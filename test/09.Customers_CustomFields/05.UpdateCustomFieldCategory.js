import {expect} from 'chai';
import { getAccessToken, getCompanyId, getBaseUrl, getCustomers_CustomFieldCategoryId } from '../Globals.js';

describe('Update custom field category name', function(){


    let response, updatedCustomFieldCategory;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            },
            body: JSON.stringify({
                "name": "Edited name e2e tests"
            })
        };

        response = await fetch(`${getBaseUrl()}v1/customers/customfields/categories/${getCustomers_CustomFieldCategoryId()}`, options);
        updatedCustomFieldCategory = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(updatedCustomFieldCategory).to.not.be.null;
    });

    it('Edited name is as expected', function(){
        expect(updatedCustomFieldCategory.data.name).to.equal("Edited name e2e tests");
    });
    
});