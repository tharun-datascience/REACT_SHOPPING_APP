import React, { useState } from 'react'
import Header from '../components/Header.jsx'
import Banner from '../components/Banner.jsx'
import Collections from '../components/Collections.jsx'
import Footer from '../components/Footer.jsx'
import WomanCollection from '../components/WomanCollection.jsx'
import { Gents, Ladies } from '../data'

const MainPage = () => {

  const [gentsFashion, setGentsFashion] = useState(Gents)
  const [ladiesFashion, setLadiesFashion] = useState(Ladies)

  // ✅ Debug logs (keep this)
  console.log("Header:", Header)
  console.log("Banner:", Banner)
  console.log("Collections:", Collections)
  console.log("WomanCollection:", WomanCollection)
  console.log("Footer:", Footer)

  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsFashion={gentsFashion} />
      <WomanCollection ladiesFashion={ladiesFashion} />
      <Footer />
    </div>
  )
}

export default MainPage