import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'

function Calendar() {
  return(
      <div className='w-8/10 h-full max-w-5xl border-2'>
        <FullCalendar
          plugins={[ dayGridPlugin ]}
          initialView="dayGridMonth"
          events={[
            {title: 'event 1', date: '2025-12-01'},
            {title: 'event 2', date: '2025-12-02'}
          ]}
        />
      </div>
  )
}

export default Calendar