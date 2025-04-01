import {expect} from 'chai';
import path from 'path';
import {fileURLToPath} from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('List all resources', function(){

    let response, resources;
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

        response = await fetch(`${Globals.getBaseUrl()}v1/resources?bookable=true&page=1&sort=name&sort_type=asc&hasOnlineWarning=false`, options);
        resources = await response.json();
        Globals.setResourceCategoryId(resources.data[0].categoryId);  
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    }); 

    it('Response is not null', function(){
        expect(resources).to.not.be.null;
    });

    it('Response is correct type - object', function(){
        expect(resources).to.be.an('object');
    });

    it('Response contains data array', function(){
        expect(resources.data).to.be.an('array');
    });
});