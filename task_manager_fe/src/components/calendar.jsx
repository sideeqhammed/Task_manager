import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'

function Calendar() {
  return(
    <div className='flex justify-center  px-8'>
      <div className='w-5xl max-w-5xl'>
        <FullCalendar
          plugins={[ dayGridPlugin ]}
          initialView="dayGridMonth"
          events={[
            {title: 'event 1', date: '2025-12-01'},
            {title: 'event 2', date: '2025-12-02'}
          ]}
        />
      </div>
      
    </div>
  )
}

export default Calendar