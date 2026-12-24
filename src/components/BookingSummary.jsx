import { fmt, CURRENCY } from '../data/mock'

export default function BookingSummary({ court, day, slot, busy, onConfirm, onCancel }) {
  return (
    <section aria-label="Booking summary" className="rounded-md bg-court p-5 text-mist" style={{ animation: 'fade-up .25s ease-out both' }}>
      <h2 className="text-xl font-extrabold">Review your booking</h2>
      <dl className="mt-3 grid grid-cols-3 gap-y-1 text-sm">
        <dt className="text-mist/70">Court</dt>
        <dd className="col-span-2 font-semibold">{court.name}, {court.setting === 'INDOOR' ? 'indoor' : 'outdoor'}, {court.surface}</dd>
        <dt className="text-mist/70">Date</dt>
        <dd className="col-span-2 font-semibold">{day.label}, {day.sub}</dd>
        <dt className="text-mist/70">Time</dt>
        <dd className="col-span-2 font-semibold">{fmt(slot)} to {fmt(slot + 1)} (1 hour)</dd>
        <dt className="text-mist/70">Total</dt>
        <dd className="col-span-2 text-lg font-extrabold">{CURRENCY}{court.pricePerHour}</dd>
      </dl>
      <p className="mt-3 text-xs text-mist/70">Cancel for free until 2 hours before the start. Online payment is not connected yet, so nothing is charged.</p>
      <div className="mt-4 flex items-center gap-4">
        <button onClick={onConfirm} disabled={busy} className="rounded-full bg-ball px-6 py-2 font-bold text-deep disabled:opacity-60">{busy ? 'Booking...' : 'Confirm booking'}</button>
        <button onClick={onCancel} disabled={busy} className="text-sm font-bold underline">Change slot</button>
      </div>
    </section>
  )
}
