import React from 'react';
import {
  FaBrain,
  FaCode,
  FaChartBar,
  FaBullhorn,
  FaPencilAlt,
  FaMugHot
} from 'react-icons/fa';

const Courses = () => {
  return (
    <div className="bg-[#FFF2EC] py-16 px-20"> {/* p-20 added here */}
      <h1 className="text-center text-3xl text-[#58504D] group-hover:text-white  font-bold">OUR COURSES</h1>
      <br />
      <h2 className="text-2xl md:text-xl font-semibold text-center text-[#58504D] mb-12">
        Explore our range of professional offerings designed to boost your skills and career
      </h2>

      {/* Top 4 Cards */}
      <div className="flex flex-wrap justify-center   gap-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 justify-center ">


        {/* Card 1 */}
        <div className="bg-white  rounded-3xl  group p-10 h-[360px] w-[280px] shadow-md hover:shadow-lg hover:text-white  hover:bg-[#FFA82A] flex flex-col items-center justify-between text-center transition duration-300 hover:scale-105">
          <FaBrain className="text-4xl group-hover:text-white  text-blue-600 mb-4" />
          <h3 className="text-xl font-bold group-hover:text-white text-gray-900">AI & Machine Learning</h3>
          <p className="text-gray-600 text-sm group-hover:text-white">
            Master neural networks, deep learning, and real-world AI applications. Hands-on projects and the latest tools included.
          </p>
          <a href="#" className="text-blue-700 group-hover:text-white  font-semibold text-sm mt-3">Read More</a>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-3xl group p-10 h-[360px] w-[280px] shadow-md hover:shadow-lg  hover:bg-[#FFA82A] flex flex-col items-center justify-between text-center transition duration-300 hover:scale-105">
          <FaCode className="text-4xl group-hover:text-white  text-blue-600 mb-4" />
          <h3 className="text-xl font-bold group-hover:text-white  text-gray-900">MERN Full Stack with AI</h3>
          <p className="text-gray-600  group-hover:text-white  text-sm">
            Learn MongoDB, Express, React, Node, and integrate AI features for smarter web applications.
          </p>
          <a href="#" className="text-blue-700 group-hover:text-white font-semibold text-sm mt-3">Read More</a>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-3xl  group p-10 h-[360px] w-[280px] shadow-md hover:shadow-lg  hover:bg-[#FFA82A] flex flex-col items-center justify-between text-center transition duration-300 hover:scale-105">
          <FaChartBar className="text-4xl group-hover:text-white  text-blue-600 mb-4" />
          <h3 className="text-xl font-bold group-hover:text-white  text-gray-900">Data Analyst with AI</h3>
          <p className="text-gray-600  group-hover:text-white  text-sm">
            Leverage AI for data cleaning, visualization, and predictive analytics. Real datasets and industry tools.
          </p>
          <a href="#" className="text-blue-700  group-hover:text-white  font-semibold text-sm mt-3">Read More</a>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-3xl group p-10 h-[360px] w-[280px] shadow-md hover:shadow-lg  hover:bg-[#FFA82A] flex flex-col items-center justify-between text-center transition duration-300 hover:scale-105">
          <FaBullhorn className="text-4xl group-hover:text-white  text-blue-600 mb-4" />
          <h3 className="text-xl font-bold group-hover:text-white  text-gray-900">Digital Marketing with AI</h3>
          <p className="text-gray-600 text-sm group-hover:text-white ">
            Use AI for content, SEO, and campaign analytics. Learn automation and smart targeting for better ROI.
          </p>
          <a href="#" className="text-blue-700  group-hover:text-white  font-semibold text-sm mt-3">Read More</a>
        </div>
      </div>

      {/* Bottom 2 Cards  */}
      <div className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
        <div></div> {/* Spacer */}
        
        {/* Card 5 */}
        <div className="bg-white rounded-3xl  group p-10 h-[360px] w-[280px] shadow-md hover:shadow-lg  hover:bg-[#FFA82A] flex flex-col items-center justify-between text-center transition duration-300 hover:scale-105">
          <FaPencilAlt className="text-4xl group-hover:text-white  text-blue-600 mb-4" />
          <h3 className="text-xl font-bold group-hover:text-white  text-gray-900">UI/UX Designer with AI</h3>
          <p className="text-gray-600 text-sm group-hover:text-white ">
            Combine design thinking with AI-driven prototyping, user testing, and personalization for next-gen experiences.
          </p>
          <a href="#" className="text-blue-700 group-hover:text-white  font-semibold text-sm mt-3">Read More</a>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-3xl group p-10 h-[360px] w-[280px] shadow-md hover:shadow-lg  hover:bg-[#FFA82A] flex flex-col items-center justify-between text-center transition duration-300 hover:scale-105">
          <FaMugHot className="text-4xl  group-hover:text-white  text-blue-600 mb-4" />
          <h3 className="text-xl font-bold group-hover:text-white  text-gray-900">Java Full Stack with AI</h3>
          <p className="text-gray-600 text-sm group-hover:text-white ">
            Build robust Java applications with integrated AI features. Learn Spring, Hibernate, REST, and AI-powered tools for modern development.
          </p>
          <a href="#" className="text-blue-700  group-hover:text-white font-semibold text-sm mt-3">Read More</a>
        </div>

        <div></div> 
      </div>
      </div>
    </div>
  );
};

export default Courses;
