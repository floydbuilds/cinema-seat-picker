# Acceptance tests: cinema seat picker

Fill in Result (Pass or Fail, with a short note) when testing the working build.

## Tap

| # | Situation | Start | Do | Expect | Result |
| --- | --- | --- | --- | --- | --- |
| 1 | Tapping a free seat | I haven't picked any seat yet. The total is ₹0 and I can't press Pay. | I tap B4 once. | B4 turns marigold and shows a tick with its name. The bar says "1 seat, B4" and "1 × ₹240". The total is ₹240 and I can press Pay. | |
| 2 | Tapping a seat already picked | I have picked B4 and B5. The total is ₹480. | I tap B5 again. | B5 goes back to a free seat and shows 5. B4 is still mine. The bar says "1 seat, B4" and "1 × ₹240". The total is ₹240. | |
| 3 | Tapping a sold seat | I have picked B4 and the total is ₹240. A3 is already sold. | I tap A3 once. | Nothing happens. A3 still has its cross, B4 is still mine and the total is still ₹240. | |

## Keyboard

| # | Situation | Start | Do | Expect | Result |
| --- | --- | --- | --- | --- | --- |
| 4 | Moving onto a seat without a mouse | I haven't picked any seat. The focus ring is on B4. | I press the Right arrow key once. | The focus ring moves to B5, so I know where I am. No seat gets picked and the total is still ₹0. | |
| 5 | Picking the seat I am on, then undoing it | The focus ring is on B4. B4 is free and the total is ₹0. | I press Space, then I press Space again. | The first press picks B4 and the total is ₹240. The second press removes B4 and the total goes back to ₹0. The focus ring stays on B4. | |
| 6 | Getting from the seats to Pay | I have picked B4 and B5. The total is ₹480 and the focus ring is on B5. | I press Tab once. | The focus ring moves to Pay. B4 and B5 are still mine and the total is still ₹480. | |

## Price

| # | Situation | Start | Do | Expect | Result |
| --- | --- | --- | --- | --- | --- |
| 7 | Picking seats from two price tiers | I have picked only B4. The total is ₹240. | I tap C4 once. | The bar says "2 seats, B4, C4" and shows both prices, "1 × ₹240 + 1 × ₹320". The total is ₹560. | |
| 8 | Removing my only seat | I have picked only B4. The total is ₹240 and I can press Pay. | I tap B4 again. | B4 goes back to a free seat. The bar says "Pick a seat to start" and "You can book up to 6 seats". The total is ₹0 and I can't press Pay. | |

## Limit

| # | Situation | Start | Do | Expect | Result |
| --- | --- | --- | --- | --- | --- |
| 9 | Tapping a seventh seat | I have picked 6 seats: B4, B5, B6, C3, C4 and C5. The total is ₹1,680. | I tap C7 once. | C7 doesn't get picked. It shows a dashed edge and a Limit label. A message tells me 6 seats is the most I can book and to remove one to add C7. My 6 seats and the ₹1,680 total don't change. | |
| 10 | Removing one, then trying again | I have the same 6 seats and the total is ₹1,680. The limit message for C7 is showing. | I tap C5 to remove it, then I tap C7. | C5 becomes free and the message goes away. Then C7 gets picked. The bar says "6 seats, B4, B5, B6, C3, C4, C7" and the total is ₹1,680. | |

## Conflict

| # | Situation | Start | Do | Expect | Result |
| --- | --- | --- | --- | --- | --- |
| 11 | Someone else books my seat | I have picked B4 and B5. The total is ₹480. | Someone else books B4 before me. | B4 turns red with a ! mark. B5 is still mine. The bar says "1 seat, B5" and the total is ₹240. A message tells me B4 was just booked and B6 is free at the same price. | |
| 12 | Accepting the seat it offers | I lost B4 and it shows a ! mark. B5 is still mine and the total is ₹240. The message offers me B6. | I tap Add B6 once. | B6 gets picked next to B5, and B4 now shows as sold. The message goes away. The bar says "2 seats, B5, B6" and "2 × ₹240". The total is ₹480. | |
| 13 | My only seat gets taken | I have picked only B4. The total is ₹240 and I can press Pay. | Someone else books B4 before me. | B4 turns red with a ! mark. The bar says "Pick a seat to start", the total is ₹0 and I can't press Pay. A message tells me B4 was just booked and offers me a free seat at the same price. | |
