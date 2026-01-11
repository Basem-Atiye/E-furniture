'use client'

import React, { use } from 'react'
import RatingInput from './RatingInput'
import { Card } from '../ui/card'
import FormContainer from '../form/FormContainer'
import { createReviewAction } from '@/utils/actions'
import { useUser } from '@clerk/nextjs'
import TextAreaInput from '../form/TextAreaInput'
import Buttons from '../form/Buttons'

function SubmitReview({id}:{id:string}) {

  const {user} = useUser();


  return (
    <div>
        <Card className='p-8 my-10'>
            <FormContainer action={createReviewAction}>
                <input type="hidden" name={"productId"} value={id}/>
                <input type="hidden" name={'authorName'} value={user?.firstName || ""}/>
                <input type="hidden" name={'authorImageUrl'} value={user?.imageUrl || ""}/>

                <RatingInput name='rating'/>
                <TextAreaInput name='comment' labelText='Feedback'/>
                <Buttons className='mt-4' text='Submit Feedback'/>

                
            </FormContainer>
        </Card>
    </div>
  )
}

export default SubmitReview