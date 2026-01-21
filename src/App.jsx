import { useState } from 'react'
import Navbar from './navbar'
import Hero from './Hero'
import Features from './Features'
import Trends from './Trends'
import HandPicked from './HandPicked'
import LatestTrends from './LatestTrends'
import TopRated from './TopRated'
import Testimonials from './Testimonials'
import FooterInfo from './FooterInfo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <Hero />
     <Features />
     <Trends />
     <HandPicked />
     <LatestTrends />
     <TopRated />
     <Testimonials />
     <FooterInfo />
    </>
  )
}

export default App
