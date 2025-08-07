import React from 'react'
import Navebar from './navebar'
import Home from './Home'
import Courses from './Courses'
import Learning from './Learning'
import Plan from './Plan'
import Page from './Page'
import Testimonials from './Testimonials'
import  Connect  from './Contect'

const App = () => {
  return (
    <div className='transition-all  duration-500 ease-in-out'>

  <Navebar/>
  <Home/>
  <Learning/>
  <Courses/>
  <Plan/>
  <Page/>
  <Testimonials/>
  <Connect/>
    </div>
  )
}

export default App