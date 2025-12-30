import Calendar from "./calendar";
import AddIcon from '@mui/icons-material/Add';

function Home() {
  return(
    <div className="h-full flex flex-wrap lg:flex-nowrap gap-4 relative border-2">
      <div className="w-auto lg:w-2/12 bg-gray-100 col-span-2 rounded-2xl shadow-2xl">
        <h1 className="m-2 p-3 bg-gray-200 font-bold text-3xl text-center rounded-2xl">Calendar</h1>
        <h2 className="m-2 p-3 bg-gray-200 font-bold text-xl rounded-2xl"> + Add Task</h2>
      </div>
      {/* <p className="w-1 bg-gray-500"></p> */}
      <div className='w-full lg:w-10/12 flex justify-center'>
        <Calendar />

      </div>
      {/* <div className="absolute bottom-10 right-1/6 bg-gray-300 w-20 h-20 text-7xl align-middle text-center rounded-xl">+</div> */}
    </div>


    // <div className="grid grid-cols-[20%_80%] relative">
    //   <div className="bg-gray-100 col-span-2 rounded-2xl shadow-2xl">
    //     <h1 className="m-2 p-3 bg-gray-200 font-bold text-3xl text-center rounded-2xl">Calendar</h1>
    //     <h2 className="m-2 p-3 bg-gray-200 font-bold text-xl rounded-2xl"> + Add Task</h2>
    //   </div>
    //   {/* <p className="w-1 bg-gray-500"></p> */}
    //   <div className='flex justify-center col-span-10 px-8'>
    //     <Calendar />

    //   </div>
    //   <div className="absolute bottom-10 right-1/6 bg-gray-300 w-20 h-20 text-7xl align-middle text-center rounded-xl">+</div>
    // </div>
  )
}

export default Home;