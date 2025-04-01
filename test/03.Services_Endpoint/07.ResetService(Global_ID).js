import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Reset Service',function(){

    let response, serviceToReset;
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
        response = await fetch(`${Globals.getBaseUrl()}v1/services/${Globals.getGlobalServiceIdToReset()}/reset?keys[]=price`, options);
        serviceToReset = await response.json();

    });

    it('Returns status 200 (OK)', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(serviceToReset).to.not.be.null;
    });

    it('Price property is reseted sucessfully', function(){
        expect(serviceToReset.data.price).to.equal(0);
    })
});