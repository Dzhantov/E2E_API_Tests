import {expect} from 'chai';
import {getAccessToken, getCompanyId, getBaseUrl, getAppointmentId} from '../Globals.js';

describe('Retrieve data for an appointment', function(){

    let response, appointmentData;
    //this.timeout(5000);

    before(async function(){

        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/appointments/${getAppointmentId()}`, options);
        appointmentData = await response.json();
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(appointmentData).to.not.be.null;
    });

    it('Property ID exists in the response', function(){
        expect(appointmentData.data).to.have.property('id');
    });
});