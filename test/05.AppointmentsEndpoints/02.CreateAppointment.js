import { expect } from "chai";
import { getAccessToken, getCompanyId, getBaseUrl, getResourceId, getServiceId, setAppointmentId } from '../Globals.js';

describe('Create Appointment', function(){

    let response, newAppointment;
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
                "resource_ids": [
                    `${getResourceId()}`
                ],
                "datetime": "2025-12-22 11:00",
              "duration": 30,
              "service_id": `${getServiceId()}`,
              "is_course": false,
              "title": "Appointment created via API test"
            })
        };

        response = await fetch(`${getBaseUrl()}v1/appointments`, options);
        newAppointment = await response.json();
        setAppointmentId(newAppointment.data.id);
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(newAppointment).to.not.be.null;
    });

    it('Response is correct type - object', function(){
        expect(newAppointment).to.be.an('object');
    });

    it('Property id exists in the response', function(){
        expect(newAppointment.data).to.have.property('id');
    });

});