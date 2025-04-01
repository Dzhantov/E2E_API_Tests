import { expect } from "chai";
import { getAccessToken, getEnterpriseId, getBaseUrl } from "../Globals.js";

describe("Retrieve Branch Data", function(){
    let response, branchData;

    before(async function(){
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'enterprise-id': `${getEnterpriseId()}`
            }
        };
        response = await fetch(`${getBaseUrl()}v1/booker-services/enterprise?region=EUROPE&enterprise_id=${getEnterpriseId()}`, options);
        branchData = await response.json();
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Returns object', function(){
        expect(branchData).to.be.an('object');
    });

    it('Enterprise ID is correct', function(){
        expect(branchData.data.enterpriseId).to.equal(getEnterpriseId());
    });
});