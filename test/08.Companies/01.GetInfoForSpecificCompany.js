import { expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId } from '../Globals.js';

describe('Get information for a company', function(){

    let response, companyData;
    this.timeout(5000);

    before(async function(){
        
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        }

        response = await fetch(`${getBaseUrl()}v1/companies?company_id=${getCompanyId()}`, options);
        companyData = await response.json();
    });

    it('Returns status code 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(companyData).to.not.be.null;
    });

    it('Company ID exists in response', function(){
        expect(companyData.data[0]).to.have.property("id");
    });
});