import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getEnterpriseCustomFieldCategoryId, getEnterpriseId, setEnterpriseCustomFieldCategoryId, } from '../Globals.js';

describe('GetEnterpriseCustomFieldCategory', function(){

    let response, newEnterpriseCustomFieldCategory;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/customfields/categories/${getEnterpriseCustomFieldCategoryId()}`, options);
        newEnterpriseCustomFieldCategory = await response.json();
        //console.log("New Enterprise Custom Field Category: ", newEnterpriseCustomFieldCategory);
    });

    it('Returns status 200', ()=>{
        expect(response.status).to.equal(200);
    }); 

    it('Response is not null', ()=>{
        expect(newEnterpriseCustomFieldCategory).to.not.be.null;
    });

    it('ID property exists', ()=>{
        expect(newEnterpriseCustomFieldCategory.data).to.have.property('id');
    });
});