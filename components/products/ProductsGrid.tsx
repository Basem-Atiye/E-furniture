import React from 'react'
import type {Product} from '@/lib/generated/prisma'
import Link from 'next/link'
import { links } from '@/utils/links'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"

import Image from 'next/image'
import { formatCurrency } from '@/utils/format'
import FavoriteToggleButton from './FavoriteToggleButton'


function ProductsGrid({products}:{products:Product[]}) {
  return (
    <section className='pb-14 pt-12 grid md:grid-cols-2 gap-4 lg:grid-cols-3'>
        
        {
            products.map((product)=> {
                const productId = product.id;
                const dollarAmount = formatCurrency(product.price)
                return(
                    <div className='group relative' key={product.id}>
                        <Link href={`${links.PRODUCTS.href}/${productId}`}>
                            <Card className='transform group-hover:shadow-xl transition-shadow duration-500'>
                                <CardContent >
                                    <div className='relative h-64 md:h-48 rounded overflow-hidden'>
                                        <Image 
                                            src={product.image}
                                            alt='product-image'
                                            fill
                                            sizes='(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw'
                                        />
                                        
                                    </div>
                                    <div className='mt-4 text-center'>
                                        <h2 className='text-lg capitalize'>{product.name}</h2>

                                        <p className='text-muted-foreground mt-2'>
                                                {dollarAmount}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link> 

                    <div className='absolute top-7 right-7 z-5'> 
                        <FavoriteToggleButton productId={productId}/>
                    </div>
                    </div>
                )
            })
        }

    </section>
  )
}

export default ProductsGrid