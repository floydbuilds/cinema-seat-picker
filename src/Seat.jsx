import { CrossIcon, TickIcon } from './icons.jsx'

// One seat. `status` is 'free', 'picked' or 'sold'.
function Seat({ id, number, tier, price, status, onTap, canTab, onMove, onFocusSeat }) {
  return (
    <button
      type="button"
      role="gridcell"
      className={`seat seat-${status}`}
      style={{ gridColumn: number <= 4 ? number + 1 : number + 2 }}
      aria-disabled={status === 'sold'}
      onClick={() => onTap(id)}
      id={id}
      tabIndex={canTab ? 0 : -1}
      onKeyDown={(event) => onMove(event, id)}
      onFocus={() => onFocusSeat(id)}
      aria-selected={status === 'sold' ? undefined : status === 'picked'}
      aria-label={`Seat ${id}, ${tier}, ₹${price}, ${status}`}
    >
      {status === 'free' && <span className="nudge">{number}</span>}
      {status === 'limit' && (
  <>
    <span className="limit-tag">Limit</span>
    <span className="nudge">{number}</span>
  </>
)}
      {status === 'picked' && (
        <>
          <TickIcon />
          <span>{id}</span>
        </>
      )}
      {status === 'sold' && <CrossIcon />}
    </button>
  )
}

export default Seat
