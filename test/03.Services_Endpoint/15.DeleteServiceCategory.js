import {expect} from 'chai';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Delete Service Category', function(){

    let response, serviceCategoryToDelete;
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
        };

        response = await fetch(`${Globals.getBaseUrl()}v1/services/categories/${Globals.getServiceCategoryId()}`, options);
        serviceCategoryToDelete = await response.json();
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Verify Delete Response type', function(){     
        expect(serviceCategoryToDelete).to.be.an('object');
    });
    
    it('Verify Delete Response content', function(){
        expect(serviceCategoryToDelete.status).to.equal(1);
    });

    it('Verify Service Category is deleted', async function(){
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        }
        response = await fetch(`${Globals.getBaseUrl()}v1/services/categories/${Globals.getServiceCategoryId()}`, options);
        expect(response.status).to.equal(404);
    })
});