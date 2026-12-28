const Navbar = () => {
  return (
    <div>
        <div className="bg-gray-700 flex justify-between p-4">
            
            <div className=" flex justify-around gap-9">
                <div className=" bg-white flex items-center justify-center rounded-4xl w-10 h-10 font-bold">
                PR
                </div>
                <input type="text" placeholder='Search something'
                className="bg-gray-600 rounded-xl h-8 hover:bg-gray-500 border-none lex items-center justify-center"
                />
            </div>

            <div className='flex justify-around gap-5'>
                <button className="bg-gray-900 text-white h-9 w-30 rounded-xl"> 
                + New Project
                </button>
                <div className=" text-white w-20 flex justify-center items-center rounded-xl">
                Account
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar