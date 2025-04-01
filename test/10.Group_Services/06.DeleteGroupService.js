 import {expect} from 'chai';
 import { getAccessToken, getBaseUrl, getCompanyId, getGroupServiceId } from '../Globals.js';

 describe('Delete a group service', function(){

        let response, deletedGroupService;
        this.timeout(5000);

        before(async function(){

            const options = {
                method: 'DELETE',
                headers: {
                    'Authorization': `${getAccessToken()}`,
                    'Content-Type': 'application/json;charset=utf-8',
                    'company-id': `${getCompanyId()}`
                }
            }

            response = await fetch(`${getBaseUrl()}v1/group-services/${getGroupServiceId()}`, options);
            deletedGroupService = await response.json();

        });

        it('Returns status code 200', function(){
            expect(response.status).to.equal(200);
        });

        it('Verify Group Service is deleted succesfully', async function(){
            
            const options = {
                method: 'GET', 
                headers: {
                    'Authorization': `${getAccessToken()}`,
                    'Content-Type': 'application/json;charset=utf-8',
                    'company-id': `${getCompanyId()}`
                }
            }
            response = await fetch(`${getBaseUrl()}v1/group-services/${getGroupServiceId()}`, options);
            expect(response.status).to.equal(404);
        });
 });