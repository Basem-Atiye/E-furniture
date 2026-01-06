import React from 'react'
import SectionTitle from '../global/SectionTitle'
import ProductsGrid from '../products/ProductsGrid'
import { fetchFeaturedProducts } from '@/utils/actions'
import EmptyList from '../global/EmptyList';

async function FeaturedProducts() {

  const featured_Products = await fetchFeaturedProducts();

  if(featured_Products.length === 0) return <EmptyList title='No products available'/>


  return (
    <section className='pt-24'>
        <SectionTitle text='Featured Products' />
        <ProductsGrid products={featured_Products}/>
    </section>
  )
}

export default FeaturedProducts