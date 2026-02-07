import React from 'react'
import Layout from '../layout/Layout'
import PropertyMarketTrends from '../components/Trends/PropertyMarketTrends'
import MostExpensiveCities from '../components/Trends/MostExpensiveCities'

function Trends() {
  return (
   <Layout>
    <PropertyMarketTrends />
    <MostExpensiveCities/>
   </Layout>
  )
}

export default Trends