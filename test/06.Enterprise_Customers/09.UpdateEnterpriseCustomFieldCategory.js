import {expect} from 'chai';
import {getAccessToken, getBaseUrl, getEnterpriseId, getEnterpriseCustomFieldCategoryId} from '../Globals.js';

describe('Update enterprise custom field category', function(){

    let response, updatedEnterpriseCusomtFieldCategory;
    this.timeout(5000);

    before(async ()=>{
        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            },
            body: JSON.stringify({
                    "name": "Edited Category via API Automated test"
            })
         }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/customfields/categories/${getEnterpriseCustomFieldCategoryId()}`, options);
        updatedEnterpriseCusomtFieldCategory = await response.json();
        //console.log("Updated Enterprise Custom Field Category: ", updatedEnterpriseCusomtFieldCategory);
    });

    it('Returns status 200', ()=>{
        expect(response.status).to.equal(200);
    });

    it('Response is not null', ()=>{
        expect(updatedEnterpriseCusomtFieldCategory).to.not.be.null;
    });

    it('Edited name is as expected', ()=>{
        expect(updatedEnterpriseCusomtFieldCategory.data.name).to.equal("Edited Category via API Automated test");
    });
});