import React from 'react';
import { TypeAnimation } from 'react-type-animation';

const Home = () => {
  return (
    <div className="w-full h-screen bg-white p-10 flex items-start justify-between px-10 pt-20 relative overflow-hidden">
      {/* Left Section */}
      <div className="w-1/2 flex flex-col items-center justify-start gap-y-4 z-10 relative text-center">
      
        <img
          src="https://maazstertech.in/assets/images/banner-left-dec.png"
          alt="Left Rings"
          className="absolute left-0 top-[90%] w-[200px] z-0"
        />

        <p className="text-gray-500 text-xl z-10">Welcome To Our EduLab</p>
        <h1 className="text-5xl font-extrabold text-black z-10">Best Place To Learn</h1>

        {/* Typewriter Animation */}
        <TypeAnimation
          sequence={[
            'java Full Stack with AI',
            1500,
            'AI & Machine Learning',
            1500,
            'MERN full Stack with AI',
            1500,
            'Data Analyst With AI',
            1500,
            'Digital Marketing with AI',
            1500,
            'UI/UX with AI',
            1500
          ]}
          wrapper="span"
          speed={50}
          className="text-4xl font-bold text-[#FF9800] z-10"
          repeat={Infinity}
        />

        <button className="z-10 mt-4 w-[200px] py-3 bg-[#FFA623] text-white text-lg rounded-md hover:bg-orange-600 transition">
          JOIN US NOW!
        </button>
      </div>

      {/* Right Section */}
      <div className="w-1/2 flex justify-center items-start pt-10 relative z-10">
        {/* circle behind girl */}
        <img
          src="https://maazstertech.in/assets/images/banner-right-dec.png"
          alt="Dotted Circle"
          className="absolute right-[20%] top-[0%] w-[350px] z-0"
        />

        {/* Girl Image */}
        <img
          src="https://maazstertech.in/assets/images/banner-right-image.png"
          alt="Girl Student"
          className="h-[450px] object-contain relative z-10"
        />
      </div>
    </div>
  );
};

export default Home;
