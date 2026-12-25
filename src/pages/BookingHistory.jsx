import { useState } from 'react'
import { Link } from 'react-router-dom'
import DashShell from '../components/DashShell'
import { useBookings } from '../context/Bookings'
import { useCourts } from '../context/Courts'
import { canCancel, slotInstant } from '../api'
import { fmt, CURRENCY } from '../data/mock'

const dayText = (b) =>
  new Date(`${b.date}T00:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

export default function BookingHistory() {
  const { history, cancel } = useBookings()
  const { courts } = useCourts()
  const [msg, setMsg] = useState('')

  const nameOf = (id) => courts.find((c) => c.id === id)?.name ?? `Court ${id}`
  const now = new Date()
  const started = (b) => slotInstant(b.date, b.h) <= now
  const live = history.filter((b) => b.status !== 'CANCELLED')
  const upcoming = live.filter((b) => !started(b)).reverse() // the server sends newest first
  const past = live.filter(started)
  const cancelled = history.filter((b) => b.status === 'CANCELLED')
  const spent = past.reduce((n, b) => n + b.price, 0)

  const doCancel = async (id) => setMsg(await cancel(id))

  const Row = ({ b, note, action }) => (
    <li className="flex items-center justify-between gap-3 py-3">
      <span>
        <span className="font-semibold">{nameOf(b.court)}</span>
        <span className="block text-sm text-deep/70">{dayText(b)}, {fmt(b.h)} to {fmt(b.h + 1)}, {CURRENCY}{b.price}</span>
      </span>
      {action ?? <span className="shrink-0 text-sm text-deep/60">{note}</span>}
    </li>
  )

  const Group = ({ title, rows, children }) => (
    <section>
      <h2 className="text-xl font-extrabold">{title}</h2>
      {rows.length === 0 ? <p className="mt-2 text-deep/60">Nothing here yet.</p> : <ul className="mt-1 divide-y divide-deep/15">{children}</ul>}
    </section>
  )

  return (
    <DashShell title="Booking history">
      <Link to="/app" className="text-sm font-bold underline">Back to booking</Link>
      <p className="text-lg">{past.length} past bookings, {CURRENCY}{spent} in total.</p>
      {msg && <p role="alert" className="rounded-md bg-red-100 p-3 text-sm font-semibold text-red-900">{msg}</p>}
      <Group title="Upcoming" rows={upcoming}>
        {upcoming.map((b) => (
          <Row key={b.id} b={b} action={canCancel(b.date, b.h)
            ? <button onClick={() => doCancel(b.id)} className="shrink-0 text-sm font-bold underline">Cancel booking</button>
            : <span className="shrink-0 text-sm text-deep/60">Too late to cancel</span>} />
        ))}
      </Group>
      <Group title="Past" rows={past}>
        {past.map((b) => <Row key={b.id} b={b} note={b.checkedIn ? 'Checked in' : 'Completed'} />)}
      </Group>
      <Group title="Cancelled" rows={cancelled}>
        {cancelled.map((b) => <Row key={b.id} b={b} note="Cancelled" />)}
      </Group>
    </DashShell>
  )
}
