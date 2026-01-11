import SectionTitle from '@/components/global/SectionTitle'
import ProductsGrid from '@/components/products/ProductsGrid';
import { fetchUserFav } from '@/utils/actions'
import React from 'react'

async function FavoritesPage() {

  const favorites= await fetchUserFav();

  if(favorites.length === 0){
    return (
      <div>
        <SectionTitle text='You have no favorites yet'/>
      </div>
    )
  }
  return(
    <div>
      <SectionTitle text='Favorites' />
      <ProductsGrid products={favorites.map((fav)=>fav.product)}/>
          
    </div>
  )

  
}

export default FavoritesPage