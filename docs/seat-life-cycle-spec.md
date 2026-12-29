# Seat life cycle

This is the spec for the seat picker. Every seat is in exactly one of these states at a time.

Status: Floyd's decisions of 28 December 2026 are included.

```mermaid
stateDiagram-v2
    direction LR
    state "Limit reached" as Limit
    state "Payment failed" as Failed
    state "Checking payment" as Checking

    Available --> Selected: tap
    Selected --> Available: tap again
    Selected --> Held: pay
    Held --> Selected: go back
    Held --> Booked: paid

    Available --> Limit: tap a 7th seat
    Limit --> Available: close message
    Held --> Available: 8-minute hold runs out
    Selected --> Unavailable: someone booked it first
    Held --> Unavailable: someone booked it first
    Unavailable --> Recover: show message
    Recover --> Available: pick again
    Held --> Failed: declined
    Failed --> Held: try again
    Failed --> Available: time runs out
    Held --> Checking: connection lost
    Checking --> Booked: paid
    Checking --> Failed: not paid
```

## States

| State | Meaning | From the roadmap? |
| --- | --- | --- |
| Available | Free to pick | Yes |
| Selected | In your cart | Yes |
| Held | Kept for you during checkout, for 8 minutes | Yes |
| Booked | Paid for, done | Yes |
| Unavailable | Someone else has it | Yes |
| Recover | Explain what happened and suggest the next best seat. After picking again, the customer continues from a free seat | Yes |
| Limit reached | Six seats are already selected, so this one stays free | Added |
| Payment failed | The payment was declined and the seat is held until the 8 minutes run out | Added |
| Checking payment | The connection dropped, so we don't yet know if the payment went through. The seat is held until we do | Added |

## Where a booking can break

| Break | What happens to the seat | What the customer needs to know |
| --- | --- | --- |
| Tap a 7th seat | Stays available | The limit is 6, and removing a seat makes room |
| Someone books it before you pay | Becomes unavailable | Which seat went, and which similar seats are free |
| Someone books it during checkout | Becomes unavailable | The same, and that they have not been charged for it |
| 8-minute hold runs out | Becomes available again | Their time ran out, and they can pick again |
| Payment declined | Stays held until the timer runs out, then becomes available | The payment failed, and they can try again |
| Connection lost while paying | Stays held until we know the result, even after the timer runs out | We are checking, so they should not pay twice |

## Rules

1. A seat is held for 8 minutes at checkout.
2. If one of several seats is taken, only that seat is removed. The others stay selected and the total updates.
3. If time runs out after a declined payment, the seat is freed. If the payment is still being checked, the seat stays held until the result is known. If it turns out unpaid after the 8 minutes, the seat is freed.

## Version 1

Builds:

- the 6-seat limit and its message
- the seat conflict ("someone booked it first") and its recover message, set off by a "simulate conflict" button

Later: the hold timer, declined payments and lost connections.
