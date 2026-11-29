const Navbar = () => {
  return (
    <div>
        <div className="bg-gray-700 flex justify-between p-4">
            <div>
                <input type="text" placeholder='Search something'
                className='bg-gray-600 rounded-2xl h-8 hover:bg-gray-500'
                />
            </div>


            <div className='flex justify-around gap-5'>
                <button> 
                + New Project
                </button>
                <div>
                Account
                </div>
            </div>
        </div>


    </div>
  )
}

export default Navbar