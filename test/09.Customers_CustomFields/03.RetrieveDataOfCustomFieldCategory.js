import { expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getCustomers_CustomFieldCategoryId } from '../Globals.js';

describe('Retrieve data of a custom field category', function(){

    let response, customFieldCategoryData;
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

        response = await fetch(`${getBaseUrl()}v1/customers/customfields/categories/${getCustomers_CustomFieldCategoryId()}`, options);
        customFieldCategoryData = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is the correct type - object', function(){
        expect(customFieldCategoryData).to.be.an('object');
    });

    it('Response is not null', function(){
        expect(customFieldCategoryData).to.not.be.null;
    });

    it('Category ID exists in the response', function(){
        expect(customFieldCategoryData.data).to.have.property("id");
    });
});