import { expect } from "chai";
import { getAccessToken, getCompanyId, getBaseUrl, getGroupServiceCategoryId } from "../Globals.js";

describe('Update group service category', function(){

    let response, updatedGroupServiceCategory;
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
                "name": "Updated Group Service Category from Automated Test"
            })
        }

        response = await fetch(`${getBaseUrl()}v1/group-services/categories/${getGroupServiceCategoryId()}`, options);
        updatedGroupServiceCategory = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(updatedGroupServiceCategory).to.not.be.null;
    });

    it('Group Service category ID exists in the response', function(){
        expect(updatedGroupServiceCategory.data).to.have.property("id");
    });

    it('Group service category name is as expected', function(){
        expect(updatedGroupServiceCategory.data.name).to.equal("Updated Group Service Category from Automated Test");
    });

});

