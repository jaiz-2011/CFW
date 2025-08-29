import { useState } from 'react'
import HeroSection from './HeroSection'
import WhyUs from './WhyUs'
import Clients from './Clients'
import AboutCompany from './AboutCompany'
import CaseStudy from './CaseStudy'
import SuccessStories from './SucessStories'
import ExpertTeam from './ExpertTeam'
import Navbar from './Navbar'
import Testimonials from './Testimonials'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>
      <HeroSection></HeroSection>
      <WhyUs></WhyUs>
      <Clients></Clients>
      <AboutCompany></AboutCompany>
      <CaseStudy></CaseStudy>
      <SuccessStories></SuccessStories>
      <ExpertTeam></ExpertTeam>
      <Testimonials></Testimonials>
    </>
  )
}

export default App
