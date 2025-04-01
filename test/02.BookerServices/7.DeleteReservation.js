import { expect } from "chai";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Delete Booking', function(){

    let response, bookingToDelete;
    let Globals;
    before(async function(){
        
        Globals = await import(path.resolve(__dirname, '../Globals.js'));
        const options = {
            method: 'DELETE',
            headers: {
                'Authorization': `${Globals.getAccessToken()}`,
                'Content-Type': 'application/json;charset=utf-8',
            },
            body: JSON.stringify({
                'secret': `${Globals.getBookingSecret()}`,
                'company_id': `${Globals.getCompanyId()}`
            })
        };

        response = await fetch(`${Globals.getBaseUrl()}v1/booker-services/reservations/${Globals.getBookingId()}`, options);
        bookingToDelete = await response.json();
        //console.log("Booking to delete: ", bookingToDelete);
    });

    it('Returns status 200', function(){
        expect(response.status).to.equal(200);
    });

    it('Verify response is true', function(){
        expect(bookingToDelete.data).to.be.true;
    })
});