import React from 'react'
import Layout from '../layout/Layout'
import LocationFinder from '../components/predict/LocationFinder'
import PropertySpecs from '../components/predict/PropertySpecs'

function PredictPage() {
  return (
    <Layout>
        <LocationFinder/>
        <PropertySpecs/>
    </Layout>
  )
}

export default PredictPage