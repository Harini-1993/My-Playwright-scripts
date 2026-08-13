import { test, expect, Page } from '@playwright/test';

test('Drap and Drop practice', async ({page}) => {
await page.goto('https://the-internet.herokuapp.com/drag_and_drop');


const draggable =  page.locator('#column-a');
const droppable =  page.locator('#column-b')

await draggable.dragTo(droppable);
await expect(droppable).toContainText('A')
await expect(draggable).toContainText('B');
}

)