import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url'; // Import helper to construct __dirname

// Construct __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe("Reserve Booking", function () {
    let response, reservedBooking;
    let Globals; 

    before(async function () {
        // Dynamically import Globals 
        Globals = await import(path.resolve(__dirname, '../Globals.js'));

        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
            },
            body: JSON.stringify({
                'company_id': `${Globals.getCompanyId()}`,
                'service_id': `${Globals.getServiceId()}`,
                'date': '2025-12-23',
                'time': '09:00',
                'resource_ids': [`${Globals.getResourceId()}`],
            })
        };
        response = await fetch(`${Globals.getBaseUrl()}v1/booker-services/reservations`, options);
        reservedBooking = await response.json();
        //console.log("Reserved Booking: ", reservedBooking);
        
        Globals.setBookingId(reservedBooking.data.id);
        Globals.setBookingSecret(reservedBooking.data.secret);
    });

    it('Returns status code 200(OK)', function () {
        expect(response.status).to.equal(200);
    });

    it('Returns booking data in correct format',function(){
        expect(reservedBooking).to.be.an('object'); 
    });

    it('Booking ID is not null', function(){
        expect(reservedBooking.data.id).to.not.be.null;
    });

    it('Booking secret is not null', function(){
        expect(reservedBooking.data.secret).to.not.be.null;
    });
});
