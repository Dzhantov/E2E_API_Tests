import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Create Resource', function () {
    let response, resource;
    let Globals;

    before(async function () {

        Globals = await import(path.resolve(__dirname, '../Globals.js'));

        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            },
            body: JSON.stringify({
                "name": "Resource from API-Test",
                "email": "tdz2@timify.com",
                "category_id": `${Globals.getResourceCategoryId()}`,
                "avatar_file": null,
                "color": null,
                "is_bookable": true,
                "skip_invitation": false,
                "is_admin": false,
                "external_id": "7777777",
                "permissions": null,
                "booking_times": [
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    }
                  ],
                "working_times": [
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    },
                    {
                      "active": true,
                      "times": [
                        {
                          "from": "08:00",
                          "until": "18:00"
                        }
                      ]
                    }
                  ]
            })
        };

        response = await fetch(`${Globals.getBaseUrl()}v1/resources`, options);
        resource = await response.json();
        //console.log("Resource: ", resource);
        Globals.setResourceId(resource.data.id);
       
        
    })
    it('Returns status 200', function () {
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(resource).to.not.be.null;
    });

    it('Response is correct type - object', function(){
        expect(resource).to.be.an('object');
    });

    it('Resource name is as expected', function(){
        expect(resource.data.name).to.equal("Resource from API-Test");
    });

    it('Resource email is as expected', function(){
        expect(resource.data.email).to.equal("tdz2@timify.com");
    });

});