import { expect } from 'chai';
import { setAccessToken, setRefreshToken, setExpires, getBaseUrl} from '../Globals.js';


const jsonData = {
  appid: "example-app-id",
  appsecret: "example-app-secret"
}

describe("Authorization", function(){

    describe("Get Token", function(){

        it('returns accessToken with status code 200, expire time correct', async function(){

            let options = {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json;charset=utf-8'
                },
                body: JSON.stringify(jsonData)
            }; 
            let response = await fetch(`${getBaseUrl()}v1/auth/token`, options);
            let responseBody = await response.json();
            
            const accessToken = responseBody.accessToken;
            const refreshToken = responseBody.refreshToken;
            const expires = responseBody.expires;

            setAccessToken(accessToken);
            setRefreshToken(refreshToken);
            setExpires(expires);

            expect(response.status).to.equal(200);
            expect(parseInt(responseBody.expires)).to.equal(7200);
        });
    });
});