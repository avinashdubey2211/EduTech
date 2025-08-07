import React from 'react';

const Page = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
    
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://maazstertech.in/assets/images/cta-bg.png"
        alt="Background"
      />

    
      <div className="absolute top-0 left-0 w-full h-full flex justify-between items-center p-48 ">
        {/* Left  */}
        <div className="w-1/2 mt-30 ">
        <div className=' h-[300px]'> <img
            className="h-full w-auto  animate-bounce [animation-duration:_15s] "
            src="https://maazstertech.in/assets/images/cta-left-image.png"
            alt="Left"
          /></div>
         
        </div>

        {/* Right  */}
        <div className="w-1/2   h-[100vl] text-white flex flex-col  gap-2" >
           <h3 className='font-bold gap-5'>Get the sale right now!</h3>
          
           <h1 className='text-2xl font-bold '>Enjoy up to 10% OFF on any course</h1>
          
          <p className='text-[15px] '>Unlock your potential with our exclusive offer—save 10% when you <br/>
          enroll in one or more courses. Don’t miss out on this limited-time <br/>
          opportunity to boost your skills and career!</p>
          <br/>

          <button className=' bg-white text-orange-400 h-full w-40  py-2 text-[15px] rounded-xl'>VIEW COURSE</button>
        </div>
          
      </div>
    </div>
  );
};

export default Page;
