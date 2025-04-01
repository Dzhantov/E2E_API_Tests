import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId } from '../Globals.js';

describe('List all customer custom fields', function(){

    let response, customFields;

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/customers/customfields`, options);
        customFields = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(customFields).to.not.be.null;
    });

    it('Data array exists in the response', function(){
        expect(customFields).to.have.property('data');
    });

    it('Data array is not empty', function(){
        expect(customFields.data).to.not.be.empty;
    });
})