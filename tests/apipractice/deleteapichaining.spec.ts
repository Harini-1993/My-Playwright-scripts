import { test, expect } from '@playwright/test';

test.describe('Booking API', () => {

    test('Delete API chaining', async ({ request }) => {
        const authResponse = await request.post(
            'https://restful-booker.herokuapp.com/auth',
            {
                data: {
                    username: 'admin',
                    password: 'password123'
                }
            }
        );

        expect(authResponse.status()).toBe(200);

        const authBody = await authResponse.json();

        console.log(authBody);


        const token = authBody.token;

        console.log('Token:', token);

        const response = await request.post(
            'https://restful-booker.herokuapp.com/booking',
            {
                data: {
                    firstname: 'Mind',
                    lastname: 'Control',
                    totalprice: 150,
                    depositpaid: true,
                    bookingdates: {
                        checkin: '2026-10-01',
                        checkout: '2026-10-05'
                    },
                    additionalneeds: 'Breakfast'
                }
            }
        );
        console.log("status", response.status());
        console.log("Content", await response.text());

        expect(response.status()).toBe(200);

        const body = await response.json();
        const bookingid = body.bookingid;
        console.log('booking ID =', bookingid);


        const del = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingid}`,
            {
                headers: {
                    Cookie: `token=${token}`
                }
            }
        );

        expect(del.status()).toBe(201);


        const getResponse = await request.get(
            `https://restful-booker.herokuapp.com/booking/${bookingid}`
        );

        expect(getResponse.status()).toBe(404);

    });

})