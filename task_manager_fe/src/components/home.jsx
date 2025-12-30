import Calendar from "./calendar";
import AddIcon from '@mui/icons-material/Add';

function Home() {
  return(
    <div className="grid grid-cols-12 gap-1">
      <div className="col-span-2">
        <h1 className="m-2 p-3 bg-gray-200 font-bold text-3xl text-center rounded-2xl">Calendar</h1>
        <h2 className="m-2 p-3 bg-gray-200 font-bold text-xl rounded-2xl"><AddIcon />Add Task</h2>
      </div>
      <p className="w-1 bg-gray-500"></p>
      <div className='flex justify-center col-span-8 px-8'>
        <Calendar />

      </div>
    </div>
  )
}

export default Home;