import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getGroupServiceCategoryId, getResourceCategoryId, setGroupServiceId } from '../Globals.js';

describe('Create group service', function(){

    let response, groupService;
    let groupServiceName = "Group Service By Automated Tests";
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
                "name": groupServiceName,
                "duration": 20,
                "dependencies": [
                    {
                        "name": "NAME",
                        "work_parallel": false,
                        "categories": [
                            `${getResourceCategoryId()}`
                        ]
                    }
                ],
                "external_id": "",
                "category_id": `${getGroupServiceCategoryId()}`,
                "description": "Creation of group service test",
                "duration_before": 0,
                "duration_after": 0,
                "price": 8.00,
                "has_online_payment": false,
                "is_bookable": true,
                "is_payment_mandatory": false,
                "max_participants": 10,
                "color": "#b22e53",
                "booking_limit": {
                    "average_working_hours": 8,
                    "allow_limit_overwrites": true,
                    "booking_limit_days": [
                        {
                            "is_active": true,
                            "day_of_week": 5,
                            "max_bookings_per_resource": 20
                        }
                    ]
                },
                "maximum_lead_time": {
                    "value": 30,
                    "frequency": "WEEKS"
                },
                "minimum_lead_time": {
                    "value": 2,
                    "frequency": "HOURS"
                },
                "cancellation_lead_time": {
                    "value": 2,
                    "frequency": "HOURS"
                }
            })
        }

        response = await fetch(`${getBaseUrl()}v1/group-services`, options);
        groupService = await response.json();
        setGroupServiceId(groupService.data.id);
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(groupService).to.not.be.null;
    });

    it('Checks if the group service ID exists in the response', function(){
        expect(groupService.data).to.have.property("id");
    });

    it('Group service name is as expected', function(){
        expect(groupService.data.name).to.equal(groupServiceName);
    });
});