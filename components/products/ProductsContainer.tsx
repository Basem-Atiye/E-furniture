import { fetchAllProducts } from '@/utils/actions'
import React from 'react'
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import { LuLayoutGrid, LuList } from 'react-icons/lu';
import Link from 'next/link';
import { links } from '@/utils/links';
import ProductsGrid from './ProductsGrid';
import ProductsList from './ProductsList';

async function ProductsContainer({layout, search}:{layout:string, search: (string | undefined)}) {

  const totalProducts = await fetchAllProducts({search});
  const lengthProducts = totalProducts.length;
  const searchTerm = search ? `&search=${search}` : '';


  return (
    <>
    {/* Header */}
    <section>
       <div className='flex justify-between items-center'>
          <h4>
            {lengthProducts} Product{lengthProducts>1 && 's' }
          </h4>

          <div className='flex gap-4'>
            <Button asChild variant={layout==='grid' ? 'default' : 'outline'} size={'icon'} >
              <Link href={`${links.PRODUCTS.href}?layout=grid${searchTerm}`}>
                <LuLayoutGrid />              
              </Link>
            </Button>

            <Button asChild variant={layout==='list' ? 'default' : 'outline'}  size={'icon'} >
              
              <Link href={`${links.PRODUCTS.href}?layout=list${searchTerm}`}>
                <LuList />           
              </Link>
            </Button>
          </div>

       </div>
       
       <Separator className='mt-4'/>
    </section>

    {/* Products section */}
    <section>
       {
          totalProducts.length === 0 ? (
          <h5>Sorry, No Products Matched Your Search</h5> 
          ): layout === 'grid' ? (
            <ProductsGrid products = {totalProducts}/>
          ): (
            <ProductsList products = {totalProducts}/>
          )
       }
    </section>

    </>
  )
}

export default ProductsContainer