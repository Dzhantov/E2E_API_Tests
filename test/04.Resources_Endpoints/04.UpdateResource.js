import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Update resource', function(){

    let response, updatedResource;
    let Globals;

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));

        const options = {
            method: 'PATCH',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            },
            body: JSON.stringify({
                "name": "Resource from API-Test Edited",
                "email": "email222@test.com"
            })
        };
        console.log("Resource ID: ", Globals.getResourceId());
        
        response = await fetch(`${Globals.getBaseUrl()}v1/resources/${Globals.getResourceId()}`, options);
        updatedResource = await response.json();
        //console.log("Response: ", updatedResource);
        
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(updatedResource).to.not.be.null;
    }); 

    it('Resourdce name updated successfully', function(){
        expect(updatedResource.data.name).to.equal("Resource from API-Test Edited");
    });
});