import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getGroupServiceCategoryId, getResourceCategoryId, getGroupServiceId } from '../Globals.js';

describe('Update group service', function(){

    let response, updatedGroupService;
    this.timeout(5000);
    let updatedGroupServiceName = "Updated group service name e2e tests";

    before(async function(){

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            },
            body: JSON.stringify({
                "name": updatedGroupServiceName,
                "duration": 20,
                "dependencies": [
                    {
                        "name": "NAME2",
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

        response = await fetch(`${getBaseUrl()}v1/group-services/${getGroupServiceId()}`, options);
        updatedGroupService = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(updatedGroupService).to.not.be.null;
    });

    it('Group Service name is updated successfully', function(){
        expect(updatedGroupService.data.name).to.equal(updatedGroupServiceName);
    });
});