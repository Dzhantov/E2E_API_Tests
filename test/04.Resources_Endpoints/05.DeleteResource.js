import { expect } from "chai";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Delete a Resource By ID', function(){

    let response, resourceToDelete;
    let Globals;

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));

        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        }
        response = await fetch(`${Globals.getBaseUrl()}v1/resources/${Globals.getResourceId()}`, options);
        resourceToDelete = await response.json();
    });

    it('Return status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Verify Delete Response type', function(){
        expect(resourceToDelete).to.be.an('object');
    });

    it('Verify Delete Response content', function(){
        expect(resourceToDelete.status).to.equal(1);
    });

    it('Verify Resource no longer exists', async function(){
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/resources/${Globals.getResourceId()}`, options);
        expect(response.status).to.equal(404);
    })
});