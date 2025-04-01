import { expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId } from '../Globals.js';

describe('Change online status of a company', function(){

    let response, companyData;
    this.timeout(5000);

    before(async function(){

        const options1 = {
            method: 'PUT',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/companies/onlinestatus`, options1);
        companyData = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(companyData).to.not.be.null;
    });

    it('IsOnline property exists in the response', function(){
        expect(companyData.data).to.have.property("isOnline");
    });


    after(async function(){

        if(companyData.data.isOnline == false){

            const options2 = {
                method: 'PUT',
                headers: {
                    'Authorization': `${getAccessToken()}`,
                    'Content-Type': 'application/json;charset=utf-8',
                    'company-id': `${getCompanyId()}`
                }
            }
            await fetch(`${getBaseUrl()}v1/companies/onlinestatus`, options2);
        }
    });
});