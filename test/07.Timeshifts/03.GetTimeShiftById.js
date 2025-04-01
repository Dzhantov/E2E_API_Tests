import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getTimeShiftId } from '../Globals.js';

describe('Get single Time SHift By ID', function(){

    let response, timeshift;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/timeshifts/${getTimeShiftId()}`, options);
        timeshift = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(timeshift).to.not.be.null;
    });

    it('Time shift ID exists in response', function(){
        expect(timeshift.data).to.have.property('id');
    });

})