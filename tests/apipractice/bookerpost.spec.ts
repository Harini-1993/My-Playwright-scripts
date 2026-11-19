import { test, expect } from '@playwright/test';

test.describe('Booking API', () => {

    test('Post booking', async ({ request }) => {

        const response = await request.post(
            'https://restful-booker.herokuapp.com/booking', {
            data: {


                firstname: 'John',
                lastname: 'Smith',
                totalprice: 150,
                depositpaid: true,
                bookingdates: {
                    checkin: '2026-09-23',
                    checkout: '2026-09-25'
                }
            }

        }
        );
         expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(body);

    });

});