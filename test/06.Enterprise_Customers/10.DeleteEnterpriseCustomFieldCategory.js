import { expect } from "chai";
import { getAccessToken, getBaseUrl, getEnterpriseId, getEnterpriseCustomFieldCategoryId } from "../Globals.js";

describe('Delete enterprise custom field category', function(){

    let response, deletedEntCustomfieldCategory;
    this.timeout(5000);

    before(async ()=>{

        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/customfields/categories/${getEnterpriseCustomFieldCategoryId()}`, options);
        deletedEntCustomfieldCategory = await response.json();
        //console.log("Deleted Enterprise Custom Field Category: ", deletedEntCustomfieldCategory);
    });

    it('Returns status 200', ()=>{
        expect(response.status).to.equal(200);
    });

    it('Verify the category does not exists anymore', async ()=>{
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/enterprise-customers/customfields/categories/:categoryId`, options);
        expect(response.status).to.equal(404);
    })
})