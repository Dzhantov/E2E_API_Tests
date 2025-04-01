import { expect } from "chai";
import { getAccessToken, getCompanyId, getBaseUrl, setResourceId, setServiceId, setResourceExternalId } from "../Globals.js";

describe("Retrieve Company Data", function() {
    
    let response, companyData;

    before(async function() {
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
                'company-id': `${getCompanyId()}`
            }
        };

        response = await fetch(`${getBaseUrl()}v1/booker-services/companies?company_id=${getCompanyId()}&region=EUROPE`, options);

        companyData = await response.json();
        setResourceId(companyData.data.companies[0].resources[0].id);
        setServiceId(companyData.data.companies[0].services[0].id);
        
        //console.log("Resource ID set:", companyData.data.companies[0].resources[0].id);
        //console.log("Service ID set:", companyData.data.companies[0].services[0].id);
        
        
        //in case some resources have external ID and some don't.

        const resourceWithExternalId = companyData.data.companies[0].resources.find(resource => resource.externalId);

        if (resourceWithExternalId) {
            setResourceExternalId(resourceWithExternalId.externalId);
            console.log("Resource External ID set:", resourceWithExternalId.externalId);
        } else {
            console.log("No resource with externalId found.");
        }

        //console.log("Resource ID set:", companyData.data.companies[0].resources[0].id);
        //console.log("Service ID set:", companyData.data.companies[0].services[0].id);
        
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Returns object', function(){
        expect(companyData).to.be.an('object');
    });

    it('Should have "data" object of company data', function(){
        expect(companyData.data).to.be.an('object');
    });

    it("data object is not null", function(){
        expect(companyData.data).to.not.be.null;
    });
});