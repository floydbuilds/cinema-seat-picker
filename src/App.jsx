import { useState } from 'react'
import './App.css'
import Seat from './Seat.jsx'
import { BackIcon, CinemaScreen, CrossIcon, Rain, TickIcon } from './icons.jsx'
import { pickedSeats, seatNumbers, soldSeats, tiers } from './seats.js'

function App() {
  // The seats that are picked right now, such as ['B4', 'B5']
  const [picked, setPicked] = useState(pickedSeats)
  // The seat someone tapped when 6 were already picked, such as 'C7'
const [limitSeat, setLimitSeat] = useState(null)

  function getStatus(id) {
    if (soldSeats.includes(id)) return 'sold'
    if (picked.includes(id)) return 'picked'
    if (limitSeat === id) return 'limit'
    return 'free'
  }

  // Tap a free seat to pick it. Tap it again to undo.
  function toggleSeat(id) {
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
              <h2 className="tier-heading">
                {tier.name} · ₹{tier.price}
              </h2>
              {tier.rows.map((row) => (
                <div className="row" key={row}>
                  <span className="row-letter">{row}</span>
                  {seatNumbers.map((number) => (
                    <Seat
                      key={number}
                      id={row + number}
                      number={number}
                      tier={tier.name}
                      price={tier.price}
                      status={getStatus(row + number)}
                      onTap={toggleSeat}
                    />
                  ))}
                </div>
              ))}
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

      {/* The words and prices below are typed in by hand for now.
          On Wednesday I replace them with values worked out from picked. */}
      <footer className="bar">
      <div role="status">
  {limitSeat && (
    <p className="message">
      You've picked 6 seats, the most you can book at once. Remove one to add {limitSeat}.
    </p>
  )}
</div>
        {picked.length === 0 ? (
  <>
    <p className="bar-seats">Pick a seat to start</p>
    <p className="bar-prices">You can book up to 6 seats</p>
  </>
) : (
  <>
    <p className="bar-seats">
      <strong>{picked.length} {picked.length === 1 ? "seat" : "seats"}</strong>, {picked.join(", ")}
    </p>
    <p className="bar-prices">{prices.join(" + ")}</p>
  </>
)}
        <div className="bar-pay">
          <p className="total">₹{total.toLocaleString("en-IN")}</p>
          <button type="button" className="pay-button"
          disabled={picked.length === 0}>
            Pay
          </button>
        </div>
      </footer>
    </div>
  )
}

export default App

