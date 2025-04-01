import { expect } from "chai";
import { getAccessToken, getCompanyId, getBaseUrl, setGroupServiceCategoryId } from "../Globals.js";

describe('Create group service category', function(){

    let response, newGroupServiceCategory;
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
                "name": "Group Service Category from Automated Test",
                "external_id": 7777
            })
        }

        response = await fetch(`${getBaseUrl()}v1/group-services/categories`, options);
        newGroupServiceCategory = await response.json();
        setGroupServiceCategoryId(newGroupServiceCategory.data.id);
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(newGroupServiceCategory).to.not.be.null;
    });

    it('Group Service category ID exists in the response', function(){
        expect(newGroupServiceCategory.data).to.have.property("id");
    });

    it('Group service category name is as expected', function(){
        expect(newGroupServiceCategory.data.name).to.equal("Group Service Category from Automated Test");
    });

});

