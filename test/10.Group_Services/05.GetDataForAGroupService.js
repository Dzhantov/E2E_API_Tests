import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getGroupServiceId } from '../Globals.js';

describe('Retrieve data for group service by ID', function(){

    let response, groupService;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/group-services/${getGroupServiceId()}`, options);
        groupService = await response.json();
        //console.log("Group Service: ", groupService);
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Data array exists in the response', function(){
        expect(groupService).to.have.property("data");
    });

    it('Group Service ID exists in the response', function(){
        expect(groupService.data).to.have.property("id");
    });
});