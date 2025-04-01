import {expect} from 'chai';
import {getAccessToken, getBaseUrl, getEnterpriseId, setEnterpriseCustomFieldCategoryId} from '../Globals.js';

describe('Get all enterprise custom field categories', function(){

    let response, enterpriseCustomFieldCategories;

    before(async ()=>{

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/customfields/categories`, options);
        enterpriseCustomFieldCategories = await response.json();
        setEnterpriseCustomFieldCategoryId(enterpriseCustomFieldCategories.data[0].id);

    });

    it('Returns status 200', ()=>{
        expect(response.status).to.equal(200);
    });

    it('Response is not null', ()=>{
        expect(enterpriseCustomFieldCategories).to.not.be.null;
    });

    it('Data array present in the response', ()=>{
        expect(enterpriseCustomFieldCategories.data).to.be.an('array');
    });
});