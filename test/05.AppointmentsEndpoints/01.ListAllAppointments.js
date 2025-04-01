import { expect } from 'chai';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('List all appointments', function(){

    let response, appointments;
    let Globals;
    this.timeout(7000);
    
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
        response = await fetch(`${Globals.getBaseUrl()}v1/appointments?from_date=2025-01-01&to_date=2026-01-01`, options);
        appointments = await response.json();
        //console.log("Appointments: ", appointments);
        
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200)
    });

    it('Response is not null', function(){
        expect(appointments).to.not.be.null;
    });

    it('Response is correct type - object', function(){
        expect(appointments).to.be.an('object');
    });

    it('Response contains data array', function(){
        expect(appointments.data).to.be.an('array');
    });
})