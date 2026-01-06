import FavoriteToggleButton from '@/components/products/FavoriteToggleButton';
import AddtoCart from '@/components/single-product/AddtoCart';
import Breadcrumbs from '@/components/single-product/Breadcrumbs';
import ProductRating from '@/components/single-product/ProductRating';
import { fetchSingleProduct } from '@/utils/actions'
import { formatCurrency } from '@/utils/format';
import Image from 'next/image';
import React from 'react'

async function ProductDetails({params}:{params:{id:string}}) {

  const {id} = await params;
  const product = await fetchSingleProduct(id);
  const dollarAmount = formatCurrency(product.price)

  console.log("PARAMS OBJECT:", params);
  console.log("ID VALUE:", params?.id);


  return (
    <section>
      <Breadcrumbs name={product.name}/>

      <section className='grid lg:grid-cols-2 mt-6 gap-y-6 lg:gap-x-10 '>
        <div className='relative h-[400px] '>
          <Image 
            src={product.image}
            alt={product.name}
            fill
            priority
            className='w-full rounded-md object-cover'
            sizes='(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw'
          />      
        </div>


        <div className='relative h-full '>
            <div className='flex items-center gap-x-8'>
              <h2 className='capitalize text-3xl font-bold'>{product.name}</h2>
              <FavoriteToggleButton productId={product.id}/>
            </div>
            <ProductRating productID={product.id}/>
            <h4 className='text-md p-2 mt-3 rounded-md bg-muted inline-block'>{dollarAmount}</h4>
            
            <p className='mt-6'>{product.description}</p>
            <AddtoCart productID={product.id}/>
        </div>
      </section>
    </section>
  )
}

export default ProductDetails