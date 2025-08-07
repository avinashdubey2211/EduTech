import React from 'react';
import { FaPaperPlane } from 'react-icons/fa';

const Plan = () => {
  return (
    <div className="bg-[#F8FAFD] py-10 px-4">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-10">
          Choose Your <span className="text-[#FF9800]">Career</span>
        </h2>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-8">
          {/* CARD1 */}
          <div className="w-[350px] p-6 group rounded-4xl bg-white text-black shadow-md hover:bg-[#FFA31E] transition duration-300 hover:scale-105  hover:text-white ">
            <h3 className="text-center text-lg font-bold text-blue-700 group-hover:text-white uppercase mb-2">SUMMER TRAINING</h3>
            <h2 className="text-center text-2xl font-bold text-[#FF9800]  group-hover:text-white  mb-6">Rs. 6500/-</h2>
            <ul className="space-y-3 text-sm mb-6">
              <li className="border-b border-gray-300 pb-2">5 Hour Daily Classes</li>
              <li className="border-b border-gray-300 pb-2">Recovery Class For Each Session</li>
              <li className="border-b border-gray-300 pb-2">Study Material Of Each Languages</li>
              <li className="border-b border-gray-300 pb-2">Free Access Of Online Portal For 1 Year</li>
              <li className="border-b border-gray-300 pb-2">Free Web Servers</li>
              <li className="border-b border-gray-300 pb-2">Project File According To Project</li>
            </ul>
            <button className="bg-[#FF9800] group-hover:bg-white text-white group-hover:text-[#FF9800] font-bold py-2 px-6 rounded flex items-center justify-center gap-2 mx-auto transition-colors duration-300">
              <FaPaperPlane /> ENROLL NOW
            </button>
          </div>

          {/* CARD2 */}
          <div className="w-[350px] p-6  group rounded-4xl bg-white text-black shadow-md hover:bg-[#FFA31E] transition duration-300 hover:scale-105 hover:text-white">
            <h3 className="text-center text-lg font-bold text-blue-700 group-hover:text-white uppercase mb-2">INDUSTRIAL TRAINING</h3>
            <h2 className="text-center text-2xl font-bold text-[#FF9800] group-hover:text-white  mb-6">Rs. 15000/-</h2>
            <ul className="space-y-3 text-sm mb-6">
              <li className="border-b border-gray-300 pb-2">Specialized Courses</li>
              <li className="border-b border-gray-300 pb-2">Increases Practical Knowledge</li>
              <li className="border-b border-gray-300 pb-2">Provides Industrial Exposure</li>
              <li className="border-b border-gray-300 pb-2">Polish Your Interdisciplinary Knowledge</li>
              <li className="border-b border-gray-300 pb-2">Develop Interpersonal Skills</li>
              <li className="border-b border-gray-300 pb-2">Customized Training Solutions</li>
            </ul>
            <button className="bg-[#FF9800] group-hover:bg-white text-white group-hover:text-[#FF9800] font-bold py-2 px-6 rounded flex items-center justify-center gap-2 mx-auto transition-colors duration-300">
              <FaPaperPlane /> ENROLL NOW
            </button>
          </div>

          {/*  CARD3 */}
          <div className="w-[350px] p-6  group rounded-4xl bg-white text-black shadow-md hover:bg-[#FFA31E] transition duration-300 hover:scale-105  hover:text-white">
            <h3 className="text-center text-lg font-bold text-blue-700 group-hover:text-white uppercase mb-2">JOB-ORIENTED TRAINING</h3>
            <h2 className="text-center text-2xl font-bold text-[#FF9800] group-hover:text-white mb-6">Rs. 30000/-</h2>
            <ul className="space-y-3 text-sm mb-6">
              <li className="border-b border-gray-300 pb-2">Job Placement Assistance</li>
              <li className="border-b border-gray-300 pb-2">Interview Preparation</li>
              <li className="border-b border-gray-300 pb-2">Industry Experts As Instructors</li>
              <li className="border-b border-gray-300 pb-2">Practical Experience</li>
              <li className="border-b border-gray-300 pb-2">Industry-Relevant Curriculum</li>
              <li className="border-b border-gray-300 pb-2">Professional Certifications</li>
            </ul>
            <button className="bg-[#FF9800] group-hover:bg-white text-white group-hover:text-[#FF9800] font-bold py-2 px-6 rounded flex items-center justify-center gap-2 mx-auto transition-colors duration-300">
              <FaPaperPlane /> ENROLL NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plan;
