import { expect } from "chai";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let newServiceName = "Local Updated 2";

describe('Update a Service', function () {

    let response, serviceToUpdate;
    let Globals;

    before(async function () {

        Globals = await import(path.resolve(__dirname, '../Globals.js'));

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            },
            body: JSON.stringify({
                "name": newServiceName,
                "duration": 40,
                "durations_pattern[]": [
                    0
                ],
                "dependencies": [
                    {
                        "categories": [
                            `${Globals.getResourceCategoryId()}`
                        ]
                    }
                ],

                "category_id": `${Globals.getServiceCategoryId()}`,
                "description": "My Description 2",
                "duration_before": 0,
                "duration_after": 0,
                "price": "1",
                "has_online_payment": false,
                "is_bookable": true,
                "is_payment_mandatory": false,
                "color": "#e5774c",

                "maximum_lead_time": {
                    "value": 1,
                    "frequency": "MONTHS"
                },
                "minimum_lead_time": {
                    "value": 5,
                    "frequency": "DAYS"
                },
                "cancellation_lead_time": {
                    "value": 1,
                    "frequency": "HOURS"
                }
            })
        }
        response = await fetch(`${Globals.getBaseUrl()}v1/services/${Globals.getServiceId()}`, options);
        serviceToUpdate = await response.json();
    });

    it('Return status 200', function () {
        expect(response.status).to.equal(200);
    });

    it('Response body is correct type - object', function(){
        expect(serviceToUpdate).to.be.an('object');
    })

    it('Updated value(name) is correct', function(){
        expect(serviceToUpdate.data.name).to.equal(newServiceName);
    });
});