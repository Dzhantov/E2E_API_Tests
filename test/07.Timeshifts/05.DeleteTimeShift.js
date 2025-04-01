import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getTimeShiftId } from '../Globals.js';

describe('Delete a time shift for a resource', function(){

    let response, deletedTimeShift;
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

        response = await fetch(`${getBaseUrl()}v1/timeshifts/${getTimeShiftId()}`, options);
        deletedTimeShift = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Verify timeshift is deleted', async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }
        response = await fetch(`${getBaseUrl()}v1/timeshifts/${getTimeShiftId()}`, options);
        expect(response.status).to.equal(404);
    })
});