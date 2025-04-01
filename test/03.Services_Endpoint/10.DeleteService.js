import { expect } from "chai";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


describe('Delete a Service', function () {

    let response, serviceToDelete;
    let Globals;

    before(async function () {

        Globals = await import(path.resolve(__dirname, '../Globals.js'));

        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        }
        response = await fetch(`${Globals.getBaseUrl()}v1/services/${Globals.getServiceId()}`, options);
        serviceToDelete = await response.json();
    });

    it('Return status 200', function () {
        expect(response.status).to.equal(200);
    });

    it('Verify Delete Response type', function(){
        expect(serviceToDelete).to.be.an('object');
    })

    it('Verify Delete Response content', function(){
        expect(serviceToDelete.status).to.equal(1);
    });

    it('Verify Service is deleted', async function(){
        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        }
        response = await fetch(`${Globals.getBaseUrl()}v1/services/${Globals.getServiceId()}`, options);
        expect(response.status).to.equal(404);
    });
});