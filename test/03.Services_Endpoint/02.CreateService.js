import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Create a Service', function(){
    let response, newService;
    let Globals;
    let newServiceName = "Test Service API E2E";

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));  

        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            },
            body: JSON.stringify({
                    "name": newServiceName,
                    "duration": 30,
                    "durations_pattern[]": [
                      0
                    ],
                    "dependencies": [
                      {
                        "categories": null,
                        "resources":[
                          `${Globals.getResourceId()}`
                        ]
                      }
                    ],
                    
                    "category_id": `${Globals.getServiceCategoryId()}`,
                    "description": "My Description",
                    "duration_before": 0,
                    "duration_after": 0,
                    "price": "string",
                    "has_online_payment": false,
                    "is_bookable": true,
                    "is_payment_mandatory": false,
                    "color": "#e5774c",
                    
                    "maximum_lead_time": {
                      "value": 1,
                      "frequency": "MONTHS"
                    },
                    "minimum_lead_time": {
                      "value": 4,
                      "frequency": "DAYS"
                    },
                    "cancellation_lead_time": {
                      "value": 2,
                      "frequency": "DAYS"
                    }
            })
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/services`, options);
        newService = await response.json(); 
        //console.log("New Service: ", newService);
        Globals.setServiceId(newService.data.id);
    });

    it('Returns status code 200(OK)', function(){
        expect(response.status).to.equal(200);
    });
    
    it('Service is created successfully', function(){
        expect(newService).to.not.be.null;
    });
    
    it('Service data is in correct format', function(){
        expect(newService).to.be.an('object');
    }); 
    
    it('Service ID is not null', function(){
        expect(newService.data.id).to.not.be.null;
    });
    
    it('Service name as expected', function(){
        expect(newService.data.name).to.equal('Test Service API E2E');
    });
    
});

