import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getTimeShiftId, getResourceId } from '../Globals.js';

describe('Update a time shift for a resource', function(){

    let response, updatedTimeShift;
    this.timeout(5000);

    before(async function(){

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            },
            body: JSON.stringify({
                "from": "2025-10-12",
                "to": "2025-10-12",
                "interval": {
                    "begin": "2025-02-12",
                    "end": "2025-02-12"
                },
                "resource_id": `${getResourceId()}`,
                "working_times": [
                    {
                        "begin": "09:20",
                        "end": "18:00"
                    },
                    {
                        "begin": "09:20",
                        "end": "18:00"
                    }
                ],
                "booking_times": [
                    {
                        "begin": "09:20",
                        "end": "18:00"
                    },
                    {
                        "begin": "09:20",
                        "end": "18:00"
                    }
                ]
            })
        }

        response = await fetch(`${getBaseUrl()}v1/timeshifts/${getTimeShiftId()}`, options);
        updatedTimeShift = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(updatedTimeShift).to.not.be.null;
    });

    it('Time shift ID exists in response', function(){
        expect(updatedTimeShift.data).to.have.property('id');
    });

    it('Working times are updated', function(){
        expect(updatedTimeShift.data.workingTimes[0].begin).to.equal("09:20");
    });

    
});