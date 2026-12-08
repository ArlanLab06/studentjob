import { days, hoursRange, periods, type WeeklySlot } from './matching'

export type AvailabilityProps = { availability: WeeklySlot[]; onAvailabilityChange: (slots: WeeklySlot[]) => void }

export function AvailabilityCalendar({ availability, onAvailabilityChange }: AvailabilityProps) {
  return (
    <div className="availability-calendar">
      <div className="availability-calendar-heading">
        <p>Select the time blocks you can work. Times are local to Kazakhstan.</p>
        <button className="text-button" type="button" disabled={!availability.length}
          onClick={() => onAvailabilityChange([])}>Reset availability</button>
      </div>
      <table>
        <caption className="sr-only">Weekly availability calendar</caption>
        <thead>
          <tr><th scope="col">Day</th>
            {periods.map(period => <th key={period.name} scope="col">{period.name}<small>{hoursRange(period.start, period.end)}</small></th>)}
          </tr>
        </thead>
        <tbody>
          {days.map(day => (
            <tr key={day}>
              <th scope="row"><span className="availability-day-full">{day}</span><abbr title={day}>{day.slice(0, 3)}</abbr></th>
              {periods.map(period => {
                const slot = `${day}:${period.name}` as const
                const checked = availability.includes(slot)
                return <td key={slot}><label className="availability-cell">
                  <input type="checkbox" aria-label={`${day} ${period.name.toLowerCase()}`} checked={checked} onChange={() =>
                    onAvailabilityChange(checked ? availability.filter(item => item !== slot) : [...availability, slot])} />
                </label></td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
