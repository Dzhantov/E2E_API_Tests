import { expect } from 'chai';
import path from 'path';
import { getAccessToken, getCompanyId, getBaseUrl, getBookingSecret, getBookingId } from '../Globals.js';

//import { fileURLToPath } from 'url'; // Import helper to construct __dirname
//import Globals from '../Globals.js'

// Construct __dirname in ESM
//const __filename = fileURLToPath(import.meta.url);
//const __dirname = path.dirname(__filename);

describe('Confirm Booking', function(){
    let response, confirmedBooking;
    //let Globals;
    this.timeout(6000);

    before(async function(){
        //Globals = await import(path.resolve(__dirname, '../Globals.js'));

        const options = {
            method: 'POST',
            headers: {
                'Authorization': `${getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
            },
            body: JSON.stringify({
                "reservation_id": `${getBookingId()}`,
                "company_id": `${getCompanyId()}`,
                'secret': `${getBookingSecret()}`,
                'fields': [ {
                    "id": "000000000000000000000001",
                    "value": "TEst111"
                },
                {
                    "id": "000000000000000000000002",
                    "value": "Test122"
                },
                {
                    "id": "000000000000000000000003",
                    "value": "test@mail.com"
                }]
            })
        };

        response = await fetch(`${getBaseUrl()}v1/booker-services/appointments/confirm`, options);
        confirmedBooking = await response.json();
        //console.log("Confirmed Booking: ", confirmedBooking);
        
    });

    it('Returns status code 200(OK)', function(){
        expect(response.status).to.equal(200);
    });

    it('Booking data is not null', function(){
        expect(confirmedBooking.data).to.not.be.null;
    });

    it('Returns booking data in correct format - object', function(){
        expect(confirmedBooking).to.be.an('object');
    });

    it('Booking ID is as expected', function(){
        expect(confirmedBooking.data.finaliseOnlineEventReservation.id).to.equal(getBookingId());
    });
});