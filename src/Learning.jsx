import React from 'react';
import { FaLaptop, FaUsers, FaUserTie, FaPen } from 'react-icons/fa';

const Learning = () => {
  return (
    <div className="bg-[#F8FAFD]  py-16 px-20">
      {/* Headings */}
      <h1 className="text-3xl font-bold text-center mb-4 text-[#58504D]">
        Empowering Your Learning Journey
      </h1>
      <h2 className="text-lg text-center font-semibold text-[#58504D] mb-12">
        Explore the different ways I can help you learn and grow in tech
      </h2>

    
      <div className="overflow-hidden  ">
        <div className="flex justify-center gap-10   h- [100vh]       max-w-7xl mx-auto flex-nowrap">
          
          {/* Card 1 */}
          <div className="bg-white   text-black w-[280px] h-[360px] group p-10 rounded-3xl shadow-2xl hover:text-white  hover:bg-[#FFA82A]  transition-all duration-300 transform hover:scale-[1.03] flex flex-col items-center justify-between text-center">
            <div className="bg-orange-400  group-hover:bg-white p-4  rounded-full">
              <FaLaptop className="text-white text-2xl group-hover:text-orange-400 " />
            </div>
            <h3 className="text-xl font-bold group-hover:text-white  text-blue-600">Online Live Classes</h3>
            <p className="text-sm text-gray-600 group-hover:text-white ">
              Interactive online sessions with real-time Q&A and project-based learning, accessible from anywhere.
            </p>
          </div>



          {/* Card 2 */}
          <div className="bg-white  text-black w-[280px] h-[360px]  group p-10 rounded-3xl shadow-md hover:text-white    hover:bg-[#FFA82A] transition-all duration-300 transform hover:scale-[1.03] flex flex-col items-center justify-between text-center">
            <div className="bg-orange-400  group-hover:bg-white p-4 rounded-full">
              <FaUsers className="text-white text-2xl group-hover:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold group-hover:text-white text-blue-600">In-Person Workshops</h3>
            <p className="text-sm text-gray-600 group-hover:text-white">
              Hands-on workshops designed to provide practical experience and collaborative learning in a classroom setting.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white text-black w-[280px] h-[360px]  group p-10 rounded-3xl shadow-md hover:text-white  hover:bg-[#FFA82A] hover:shadow-xl transition-all duration-300 transform hover:scale-[1.03] flex flex-col items-center justify-between text-center">
            <div className="bg-orange-400 group-hover:bg-white p-4 rounded-full">
              <FaUserTie className="text-white text-2xl group-hover:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold group-hover:text-white text-blue-600">1-on-1 Mentorship</h3>
            <p className="text-sm text-gray-600  group-hover:text-white">
              Personalized guidance and support tailored to your learning goals, with direct feedback and career advice.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white  text-black w-[280px] h-[360px]  group p-10 rounded-3xl shadow-md hover:text-white  hover:bg-[#FFA82A] hover:shadow-xl transition-all duration-300 transform hover:scale-[1.03] flex flex-col items-center justify-between text-center">
            <div className="bg-orange-400 p-4 group-hover:bg-white rounded-full">
              <FaPen className="text-white text-2xl group-hover:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold group-hover:text-white text-blue-600">Custom Course Creation</h3>
            <p className="text-sm text-gray-600 group-hover:text-white">
              Development of custom courses and learning paths to suit your unique needs and interests in technology.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Learning;
