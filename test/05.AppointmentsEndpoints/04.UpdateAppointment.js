import { expect } from "chai";
import { getAccessToken, getCompanyId, getBaseUrl, getResourceId, getServiceId, getAppointmentId } from '../Globals.js';

describe('Update Appointment', function(){

    let response, editedAppointment;
    this.timeout(5000);
    let newAppointmentTitle = 'Edited appointment name';

    before(async function(){

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            },
            body: JSON.stringify({
                "resource_ids": [
                    `${getResourceId()}`
                ],
                "datetime": "2025-12-19 10:30",
              "duration": 30,
              "service_id": `${getServiceId()}`,
              "is_course": false,
              "title": newAppointmentTitle
            })
        };

        response = await fetch(`${getBaseUrl()}v1/appointments/${getAppointmentId()}`, options);
        editedAppointment = await response.json();
        
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(editedAppointment).to.not.be.null;
    });

    it('Response is correct type - object', function(){
        expect(editedAppointment).to.be.an('object');
    });

    it('Property id exists in the response', function(){
        expect(editedAppointment.data).to.have.property('id');
    });

    it('Appointment title updated successfully', function(){
        expect(editedAppointment.data.title).to.equal(newAppointmentTitle);
    });
});