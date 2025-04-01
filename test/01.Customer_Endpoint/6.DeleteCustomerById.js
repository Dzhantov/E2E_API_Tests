import { expect } from 'chai';
import {getAccessToken, getCompanyId, getBaseUrl, getUserId } from '../Globals.js';

describe("Delete customer", function(){
    let response, customerToDelete;

    before(async function(){
        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/customers/${getUserId()}`, options);
        customerToDelete = await response.json();
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Verify customer is deleted', async function(){
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };
        response = await fetch(`${getBaseUrl()}v1/customers/${getUserId()}`, options);
        expect(response.status).to.equal(404);
    });
});