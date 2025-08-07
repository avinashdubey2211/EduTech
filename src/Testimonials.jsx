import React from 'react';

const testimonials = [
  {
    name: 'Diya Gupta',
    role: 'Digital Marketing',
    text: 'The digital marketing course was hands-on and up-to-date. I gained skills that helped me start my career in marketing!',
    image: 'https://maazstertech.in/assets/images/diya.jpg',
  },
  {
    name: 'Subhi Soni',
    role: 'Digital Marketing',
    text: 'I gained real-world digital marketing skills and confidence. The mentors truly care about your growth!',
    image: 'https://maazstertech.in/assets/images/subhi.jpg',
  },
  {
    name: 'Aman Singh',
    role: 'Digital Marketing',
    text: 'Amazing mentors and a supportive community. The hands-on projects made all the difference.',
    image: 'https://maazstertech.in/assets/images/syed.jpg',
  },
  {
    name: 'Prashant Varma',
    role: 'Full Stack Developer',
    text: 'Amazing mentors and a supportive community. The hands-on projects made all the difference.',
    image: 'https://maazstertech.in/assets/images/prashant.png',
  },
  {
    name: 'Rohan Varma',
    role: 'Data Analyst',
    text: 'The personalized feedback and real-world examples helped me grow faster than I expected.',
    image: 'https://maazstertech.in/assets/images/taha.jpg',
  },
  {
    name: 'Ritik Sharma',
    role: 'UI/UX Designer',
    text: 'The courses were practical and engaging. I landed my dream job thanks to the skills I learned here!',
    image: 'https://maazstertech.in/assets/images/ritik.png',
  },
];

const Testimonials = () => {
  return (
    <div className="w-full px-6 py-14 bg-white">
      <h1 className="text-3xl font-bold text-center text-[#ff9800] mb-2">Testimonials</h1>
      <h2 className="text-xl font-semibold text-center mb-10">What our students say</h2>

    
      <div className="w-[1024px] mx-auto overflow-x-auto  py-10 px-8 rounded-2xl">
        <div className="flex gap-10 min-w-[1800px]">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="w-[300px] h-[300px] bg-white p-2 rounded-3xl shadow-2xl shadow-gray-400 text-center flex-shrink-0 transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-105 hover:shadow-blue-400]"
            >
              <div className="flex justify-center mb-6">
                <img
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  src={t.image}
                  alt={t.name}
                />
              </div>
              <p className="text-gray-600 italic mb-4 text-[15px] leading-snug px-2">
                "{t.text}"
              </p>
              <h3 className="text-[#ff9800] font-bold text-lg">{t.name}</h3>
              <p className="text-gray-500 text-sm">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
