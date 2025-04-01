import {expect} from 'chai';
import {getAccessToken, getCompanyId, getBaseUrl, getAppointmentId} from '../Globals.js';

describe('Delete an appointment', function(){

    let response, deletedAppointment;

    before(async function(){

        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/appointments/${getAppointmentId()}`, options);
        deletedAppointment = await response.json();
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Verify appointment was deleted', async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/appointments/${getAppointmentId()}`, options);
        expect(response.status).to.equal(404);
    });
})