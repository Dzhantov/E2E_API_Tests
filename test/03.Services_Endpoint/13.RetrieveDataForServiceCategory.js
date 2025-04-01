import { expect } from "chai";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Retrieve Data For Service Category', function(){
    let response, serviceCategory;
    let Globals;

    before(async function(){

        Globals = await import(path.resolve(__dirname, '../Globals.js'));
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${Globals.getCompanyId()}`
            }
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/services/categories/${Globals.getServiceCategoryId()}`, options);
        serviceCategory = await response.json();
        //console.log("Service Category: ", serviceCategory);
    });
    
    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(serviceCategory).to.not.be.null;
    });

    it('Response is correct type - object', function(){
        expect(serviceCategory).to.be.an('object');
    });

    it('Service category ID is as expected', function(){
        expect(serviceCategory.data.id).to.equal(Globals.getServiceCategoryId());
    });
});