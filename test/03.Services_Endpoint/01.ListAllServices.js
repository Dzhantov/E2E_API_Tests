import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('List all services', function(){
    let response, services;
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
        }

    response = await fetch(`${Globals.getBaseUrl()}v1/services?page=1&limit=20&sort=name&sort_type=asc&with_full_attributes=true`, options);

    services = await response.json();
    //console.log("Services: ", services);
    
    Globals.setServiceCategoryId(services.data[0].categoryId);
    });

    it('Returns status Code 200', function(){
        expect(response.status).to.equal(200);
    }); 

    it('Response is an object', function(){
        expect(services).to.be.an('object');
    });

    it('Response have data array with services', function(){
        expect(services.data).to.be.an('array');
    });

    it('Data array is not null', function(){
        expect(services.data).to.not.be.null;
    });

    it('Data array is not empty', function(){
        expect(services.data).to.not.be.empty;
    });
});