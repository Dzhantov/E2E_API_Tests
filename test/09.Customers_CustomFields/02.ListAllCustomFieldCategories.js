import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, setCustomers_CustomFieldCategoryId } from '../Globals.js';

describe('List all custom field categories', function(){

    let response, customFieldCategories;

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/customers/customfields/categories`, options);
        customFieldCategories = await response.json();
        setCustomers_CustomFieldCategoryId(customFieldCategories.data[0].id);
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(customFieldCategories).to.not.be.null;
    });

    it('Data array exists in the response', function(){
        expect(customFieldCategories).to.have.property('data');
    });

    it('Data array is not empty', function(){
        expect(customFieldCategories.data).to.not.be.empty;
    });
})