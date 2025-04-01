import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getGroupServiceCategoryId } from '../Globals.js';

describe('Delete a group service category', function(){

    let response, deletedGroupServiceCategory;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/group-services/categories/${getGroupServiceCategoryId()}`, options);
        deletedGroupServiceCategory = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    }); 

    it('Verify group service category is deleted', async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }
        response = await fetch(`${getBaseUrl()}v1/group-services/categories/${getGroupServiceCategoryId()}`, options);
        expect(response.status).to.equal(404);
    })
});