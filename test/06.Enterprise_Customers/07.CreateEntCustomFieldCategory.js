import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getEnterpriseId, setEnterpriseCustomFieldCategoryId} from '../Globals.js';

describe('Create enterprise custom field category', function(){

    let response, enterpriseCustomFieldCategory;
    this.timeout(5000);

    before(async ()=>{

         const options = {
            method: 'POST',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            },
            body: JSON.stringify({
                    "name": "Created Category via API Automated test"
            })
         }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/customfields/categories`, options);
        enterpriseCustomFieldCategory = await response.json();
        setEnterpriseCustomFieldCategoryId(enterpriseCustomFieldCategory.data.id);
        //console.log("Created Enterprise Custom Field Category: ", enterpriseCustomFieldCategory);
    });

    it('Returns status 200', ()=>{
        expect(response.status).to.equal(200);
    });

    it('Response is not null', ()=>{
        expect(enterpriseCustomFieldCategory).to.not.be.null;
    });

    it('Data object exists in the response', ()=>{
        expect(enterpriseCustomFieldCategory.data).to.not.be.null;
    });

    it('Category name is as expected', ()=>{
        expect(enterpriseCustomFieldCategory.data.name).to.equal("Created Category via API Automated test");
    });
});