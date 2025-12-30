function Header() {

  return(
    <div className="bg-gray-400 m-3 mb-5 py-3 px-10 flex justify-between rounded-xl items-center">
      <h1 className="font-extrabold text-4xl">My Tasks</h1>
      <div className="flex justify-center gap-7">
        <p>Home</p>
        <p>About</p>
      </div>
    </div>
  )
}

export default Header