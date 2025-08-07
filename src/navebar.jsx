import React from 'react'

const Navebar = () => {
  return (
    <div className=' h-20 w-full flex  items-center  sticky z-50  shadow top-0 justify-between  bg-white px-10  gap-20  border-amber-300 '>
       
            <div className=' flex w-[20%]  items-center justify-between  transform transition duration-300 hover:scale-110 '>
            <img  className ="h-16 w-auto "     src ="https://maazstertech.in/assets/images/maazster-logo.png"/>
              
            </div>

            <div className='flex  w-[70%]   items-center justify-between  font-semibold   uppercase'>

                 
                   
                   
                        <p className='hover:text-[#FF9800] hover:underline decoration-2  transform transition duration-300 hover:scale-110'>Home</p>
                                                <p className='hover:text-[#FF9800] hover:underline decoration-2  transform transition duration-300 hover:scale-110'>LEARNING</p>

                         <p  className='hover:text-[#FF9800] hover:underline decoration-2 transform transition duration-300 hover:scale-110'>Courses</p>
                          <p className='hover:text-[#FF9800] hover:underline decoration-2 transform transition duration-300 hover:scale-110'>Plans</p>
                           <p className='hover:text-[#FF9800] hover:underline decoration-2 transform transition duration-300 hover:scale-110'>Testimonials</p>
                           <p><button className='bg-[#FF9800]   hover:bg-orange-500 h-full py-2 px-5 w-full rounded-3xl text-white font-bold transform transition duration-300 hover:scale-110'>Contact Us</button></p>
                  
                     
               
               
            </div>
        

    </div>
  )
}

export default Navebar