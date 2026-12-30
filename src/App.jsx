import { useState } from 'react'
import './App.css'
import Seat from './Seat.jsx'
import { BackIcon, CinemaScreen, CrossIcon, Rain, TickIcon } from './icons.jsx'
import { pickedSeats, seatNumbers, soldSeats, tiers } from './seats.js'

function App() {
  // The seats that are picked right now, such as ['B4', 'B5']
  const [picked, setPicked] = useState(pickedSeats)

  function getStatus(id) {
    if (soldSeats.includes(id)) return 'sold'
    if (picked.includes(id)) return 'picked'
    return 'free'
  }

  // Tap a free seat to pick it. Tap it again to undo.
  function toggleSeat(id) {
    if (picked.includes(id)) {
      setPicked(picked.filter((seat) => seat !== id))
    } else {
      setPicked([...picked, id])
    }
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
        <p className="bar-seats">
          <strong>2 seats</strong>, B4, B5
        </p>
        <p className="bar-prices">2 × ₹240</p>
        <div className="bar-pay">
          <p className="total">₹480</p>
          <button type="button" className="pay-button">
            Pay
          </button>
        </div>
      </footer>
    </div>
  )
}

export default App
