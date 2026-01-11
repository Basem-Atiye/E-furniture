import React from 'react'
import { Card, CardContent, CardHeader } from '../ui/card'
import Comment from './Comment'
import Image from 'next/image'
import Rating from './Rating'

type ReviewCardProps = {
    reviewInfo:{
        comment:string,
        rating: number,
        name:string,
        image: string,
    }
    children?: React.ReactNode
}



function Reviewcard({reviewInfo, children}:ReviewCardProps) {
  return (
    <Card>
        <CardHeader>
            <div className='flex items-center gap-6'>
                <Image 
                    src={reviewInfo.image}
                    alt={reviewInfo.name}
                    width={50}
                    height={50}
                    className='w-15 h-15 rounded-full capitalize mb-1'
                />

                <div className=''>
                    <h3 className='text-md font-bold capitalize mb-1'>
                        {reviewInfo.name}
                    </h3>

                    <Rating rating={reviewInfo.rating}/>
                </div>
            </div>
        </CardHeader>

        <CardContent>
            {reviewInfo.comment}
        </CardContent>

        <div>
            {children}
        </div>
    </Card>
  )
}

export default Reviewcard