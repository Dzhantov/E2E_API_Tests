import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, setCustomers_CustomFieldCategoryId } from '../Globals.js';

describe('Create customer custom field category', function(){

    let response, newCustomFieldCategory;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            },
            body: JSON.stringify({
                    "name": "test",
                    "order_index": "6"
            })
        }
    
        response = await fetch(`${getBaseUrl()}v1/customers/customfields/categories`, options);
        newCustomFieldCategory = await response.json();
        setCustomers_CustomFieldCategoryId(newCustomFieldCategory.data.id);
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(newCustomFieldCategory).to.not.be.null;
    });

    it('Custom fields category ID exists in the response', function(){
        expect(newCustomFieldCategory.data).to.have.property("id");
    });
});