import { test, expect } from '@playwright/test';

test.describe('Booking API', () => {

    test('API chaining', async ({ request }) => {

     const response = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
        data: {
            firstname: 'John',
            lastname: 'Cool',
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
const bookingid = body.bookingid ;
console.log('booking ID =', bookingid);

const check = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingid}`);

expect(check.status()).toBe(200);
const details = await check.json();

console.log(details);
expect(details.firstname).toBeDefined();
expect(details.lastname).toBeDefined();

});

})