'use client'

import Buttons from '@/components/form/Buttons'
import FormContainer from '@/components/form/FormContainer'
import ImageInput from '@/components/form/ImageInput'
import { Button } from '@/components/ui/button'
import { actionFunction } from '@/utils/types'
import Image from 'next/image'
import React, { useState } from 'react'


type ImageInputProps = {
    image:string,
    name:string,
    action: actionFunction,
    text: string,
    children?: React.ReactNode
}



function ImageInputContainer(props: ImageInputProps) {

    const {image, name, action, text, children} = props;

    const [isUpdateFormVisible, setIsUpdateFormVisible] = useState(false)

  return (
    <div className='mb-8'>
        <Image
            src={image}
            alt={name}
            width={200}
            height={200}
            className='rounded-md object-cover mb-4 w-[200px] h-[200px]'
        />


       


        <Button variant={"outline"} size={"sm"} className='hover:cursor-poibter' onClick={()=> setIsUpdateFormVisible(prev => !prev)}>
            {text}
        </Button>


        {isUpdateFormVisible && (
            <div className='max-w-md mt-4'>
                <FormContainer action={action}>
                    {children}
                    <ImageInput name="image"/>
                    <Buttons size={"sm"}/>
                </FormContainer>
            </div>
        )}


    </div>
  )
}

export default ImageInputContainer