import { useEffect, useRef, useState } from 'react'
import './App.css'
import Seat from './Seat.jsx'
import { BackIcon, CinemaScreen, CrossIcon, Rain, TickIcon } from './icons.jsx'
import { pickedSeats, seatNumbers, soldSeats, tiers } from './seats.js'

function App() {
  // The seats that are picked right now, such as ['B4', 'B5']
  const [picked, setPicked] = useState(pickedSeats)
  // The seat someone tapped when 6 were already picked, such as 'C7'
const [limitSeat, setLimitSeat] = useState(null)
  // The seat the keyboard is on
  const [focusSeat, setFocusSeat] = useState('A1')
  // Turns true when someone presses Pay
  const [booked, setBooked] = useState(false)
  const bookedMessage = useRef(null)

  // Pay disappears after a booking, so move the keyboard to the message
  useEffect(() => {
    if (booked) bookedMessage.current.focus()
  }, [booked])

  function getStatus(id) {
    if (soldSeats.includes(id)) return 'sold'
    if (picked.includes(id)) return 'picked'
    if (limitSeat === id) return 'limit'
    return 'free'
  }

  // Arrow keys move from seat to seat
  function moveFocus(event, id) {
    if (!event.key.startsWith('Arrow')) return
    event.preventDefault()

    const rows = ['A', 'B', 'C', 'D', 'E', 'F']
    let row = rows.indexOf(id[0])
    let number = Number(id[1])

    if (event.key === 'ArrowRight') number = number + 1
    if (event.key === 'ArrowLeft') number = number - 1
    if (event.key === 'ArrowDown') row = row + 1
    if (event.key === 'ArrowUp') row = row - 1

    const nextSeat = document.getElementById(rows[row] + number)
    if (nextSeat) nextSeat.focus()
  }

  // Tap a free seat to pick it. Tap it again to undo.
  function toggleSeat(id) {
    if (booked || soldSeats.includes(id)) return
  if (picked.includes(id)) {
    setPicked(picked.filter((seat) => seat !== id))
    setLimitSeat(null)
  } else if (picked.length === 6) {
    setLimitSeat(id)
  } else {
    setPicked([...picked, id])
  }
}
let total = 0
const prices = []
for (const tier of tiers) {
  const count = picked.filter((seat) => tier.rows.includes(seat[0])).length
  total = total + count * tier.price
  if (count > 0) prices.push(`${count} × ₹${tier.price}`)
}
  return (
    <div className="page">
      <header className="header">
        <Rain />
        <button type="button" className="back-button" aria-label="Back">
          <BackIcon />
        </button>
        <div>
          <h1 className="film">The Last Monsoon</h1>
          <p className="showtime">Today, 7:30 PM, Screen 2</p>
        </div>
      </header>

      <main className="hall">
        <div className="cinema-screen">
          <CinemaScreen />
          <span className="cinema-screen-label">Screen</span>
        </div>

        <div className="tiers">
          {tiers.map((tier) => (
            <section className="tier" key={tier.name}>
              <h2 className="tier-heading" id={`tier-${tier.name}`}>
                {tier.name} · ₹{tier.price}
              </h2>
              {/* The roles tell a screen reader that this is a grid of seats */}
              <div className="tier-rows" role="grid" aria-labelledby={`tier-${tier.name}`}>
              {tier.rows.map((row) => (
                <div className="row" role="row" key={row}>
                  <span className="row-letter" role="rowheader">{row}</span>
                  {seatNumbers.map((number) => (
                    <Seat
                      key={number}
                      id={row + number}
                      number={number}
                      tier={tier.name}
                      price={tier.price}
                      status={getStatus(row + number)}
                      onTap={toggleSeat}
                      canTab={focusSeat === row + number}
                      onMove={moveFocus}
                      onFocusSeat={setFocusSeat}
                    />
                  ))}
                </div>
              ))}
              </div>
            </section>
          ))}
        </div>

        <ul className="legend">
          <li>
            <span className="key seat-free" />
            <span className="nudge">Free</span>
          </li>
          <li>
            <span className="key seat-picked">
              <TickIcon />
            </span>
            <span className="nudge">Yours</span>
          </li>
          <li>
            <span className="key seat-sold">
              <CrossIcon />
            </span>
            <span className="nudge">Sold</span>
          </li>
        </ul>
      </main>

      <footer className="bar">
      <div role="status">
  {limitSeat && (
    <p className="message">
      You've picked 6 seats, the most you can book at once. Remove one to add {limitSeat}.
    </p>
  )}
</div>
        {/* A screen reader reads this out each time it changes */}
        <div role="status">
        {picked.length === 0 ? (
  <>
    <p className="bar-seats">Pick a seat to start</p>
    <p className="bar-prices">You can book up to 6 seats</p>
  </>
) : (
  <>
    <p className="bar-seats" ref={bookedMessage} tabIndex={-1}>
      {booked && <strong>Booked: </strong>}
      <strong>{picked.length} {picked.length === 1 ? "seat" : "seats"}</strong>, {picked.join(", ")}
    </p>
    <p className="bar-prices">{prices.join(" + ")}</p>
  </>
)}
        </div>
        <div className="bar-pay">
          <p className="total" role="status"><span className="sr-only">Total </span>₹{total.toLocaleString("en-IN")}</p>
          {booked ? (
            <p className="bar-prices">No money was taken</p>
          ) : (
            <button
              type="button"
              className="pay-button"
              disabled={picked.length === 0}
              onClick={() => {
                setLimitSeat(null)
                setBooked(true)
              }}
            >
              Pay
            </button>
          )}
        </div>
      </footer>
    </div>
  )
}

export default App

