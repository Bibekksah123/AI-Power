import React from 'react'
import Hero from '../../../components/student/User/Hero'
import SearchBar from '../../../components/student/other/SearchBar'
import CompaniesList from '../../../components/student/course/CompaniesList'
import CourseSection from '../../../components/student/course/CourseSection'
import TestmonialSection from '../../../components/student/other/TestmonialSection'
import CallToAction from '../../../components/student/other/CallToAction'
import Footer from '../../../components/student/User/Footer'

function Home() {
  return (
    <div className='flex flex-col text-center space-y-7'>
      <Hero />
      <SearchBar />
      <CompaniesList />
      <CourseSection />
      <TestmonialSection />
      <CallToAction />
      <Footer/>
    </div>
  )
}

export default Home