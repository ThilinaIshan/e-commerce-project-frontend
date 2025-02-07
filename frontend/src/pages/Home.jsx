import React from 'react'
import Hero from '../components/layout/Hero'
import GenderCollectionSection from '../components/products/GenderCollectionSection'
import NewArrivals from '../components/products/NewArrivals'
import ProductDetaills from '../components/products/ProductDetails'

function Home() {
  return (
    <div>
        <Hero />
        <GenderCollectionSection />
        <NewArrivals />

        {/* best sellers */}
        <h2 className='text-3xl text-center font-bold mb-4'>Best Sellers</h2>
        <ProductDetaills />
    </div>
  )
}

export default Home