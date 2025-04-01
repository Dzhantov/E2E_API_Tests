import { expect } from "chai";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Create Service Category', function(){

    let response, serviceCategory;
    let Globals;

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
                "name": "Test Service Category via API"
            })
        }
        response = await fetch(`${Globals.getBaseUrl()}v1/services/categories`, options);
        serviceCategory = await response.json();
        Globals.setServiceCategoryId(serviceCategory.data.id);
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(serviceCategory).to.not.be.null;
    });

    it('Service category name is correct', function(){
        expect(serviceCategory.data.name).to.equal("Test Service Category via API");
    });
});