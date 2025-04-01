import {expect} from 'chai';
import { getAccessToken, getBaseUrl, getCompanyId, getResourceId } from '../Globals.js';

describe('List all timeshifts for a certain resource', function(){

    let response, timeshifts;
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

        response = await fetch(`${getBaseUrl()}v1/timeshifts?from=2025-01-01&to=2026-01-30&resource_ids[]=${getResourceId()}`, options);
        timeshifts = await response.json();
        
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Response is not null', function(){
        expect(timeshifts).to.not.be.null;
    });

    it('Data array exists', function(){
        if(timeshifts.data){
            expect(timeshifts.data).to.be.an('array');
        }
        else{
            console.log("No timeshifts array found in the response");
        }
    });

    it('Check timeshift ID property if there is any', function(){
        if(timeshifts.data.length > 0){
            expect(timeshifts.data[0]).to.have.property('id');
        }else{
            console.log("No timeshifts array found in the response");
        }
    })


})