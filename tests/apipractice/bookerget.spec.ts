import { test, expect } from '@playwright/test';

test.describe('Booking API', () => {

    test('Get booking', async ({ request }) => {

        const response = await request.get(
            'https://restful-booker.herokuapp.com/booking/1'
        );

        expect(response.status()).toBe(200);

        const body = await response.json();
      

        console.log(body);

    });

});