import { expect } from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getResourceId, setResourceId, setTimeShiftId } from '../Globals.js';

describe('Create time shift for a resource', function () {
    let response, timeShift, resources;

    this.timeout(5000);

    before(async function () {
        const options1 = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }
        response = await fetch(`${getBaseUrl()}v1/resources?sort=name&sort_type=asc&hasOnlineWarning=false`, options1);
        resources = await response.json();
        setResourceId(resources.data[0].id);

        const options2 = {
            method: 'POST',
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
                        "begin": "09:00",
                        "end": "18:00"
                    },
                    {
                        "begin": "09:00",
                        "end": "18:00"
                    }
                ],
                "booking_times": [
                    {
                        "begin": "09:00",
                        "end": "18:00"
                    },
                    {
                        "begin": "09:00",
                        "end": "18:00"
                    }
                ]
            })
        }

        response = await fetch(`${getBaseUrl()}v1/timeshifts`, options2);
        timeShift = await response.json();
        //console.log(timeShift);
        
        setTimeShiftId(timeShift.data.id);
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Timeshift ID property exists', function(){
        expect(timeShift.data.id).to.not.be.null;
    });

    it('Interval property exists', function(){
        expect(timeShift.data.interval).to.be.an('object');
    });
});