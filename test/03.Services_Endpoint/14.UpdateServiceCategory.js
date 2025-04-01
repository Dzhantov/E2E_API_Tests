import {expect} from 'chai';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Update Service Category', function(){
    let response, serviceCategoryToUpdate;
    let Globals;

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));
        const options = {
            method: 'PATCH',
            headers:{
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            },
            body: JSON.stringify({
                "name": "Test Service Category via API - Updated"
            })
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/services/categories/${Globals.getServiceCategoryId()}`, options);
        serviceCategoryToUpdate = await response.json();
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){      
        expect(serviceCategoryToUpdate).to.not.be.null;
    });

    it('Name property exists', function(){
        expect(serviceCategoryToUpdate.data.name).to.exist;
    });

    it('Service Category Name updated successfully', function(){
        expect(serviceCategoryToUpdate.data.name).to.equal("Test Service Category via API - Updated");
    });
});