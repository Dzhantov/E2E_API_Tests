import {expect} from 'chai';
import { getAccessToken, getCompanyId, getBaseUrl, getCustomers_CustomFieldCategoryId } from '../Globals.js';

describe('Delete custom field category', function(){

    let response, deletedCategory;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/customers/customfields/categories/${getCustomers_CustomFieldCategoryId()}`, options);
        deletedCategory = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Verify category is deleted', async function(){

        const options = {
            method: 'GET', 
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }
        response = await fetch(`${getBaseUrl()}v1/customers/customfields/categories/${getCustomers_CustomFieldCategoryId()}`, options);
        expect(response.status).to.equal(404);
    });
});