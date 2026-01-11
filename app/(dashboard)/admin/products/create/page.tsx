import React from 'react'

import FormInput from '@/components/form/FormInput'
import Buttons from '@/components/form/Buttons'
import FormContainer from '@/components/form/FormContainer'
import { createProductFunction } from '@/utils/actions'
import TextAreaInput from '@/components/form/TextAreaInput'
import PriceInput from '@/components/form/PriceInput'
import ImageInput from '@/components/form/ImageInput'
import CheckBoxInput from '@/components/form/CheckBoxInput'




function CreateProductPage() {

  return (
    <section>
      <h1 className='2xl font-semibold mb-8 capitalize'>Create Product</h1>

      <div className='border p-8 rounded-md'>
        <FormContainer action={createProductFunction}>
            <div className='grid gap-4 md:grid-cols-2 my-4'>
                <FormInput 
                  type='text'
                  name='name'
                  label='Product Name'
                />

                <PriceInput />

                <ImageInput name='image'/>

                <TextAreaInput 
                  name='description'
                  labelText='Product Name'
                />

                <div className='mt-6'>
                    <CheckBoxInput name='featured' label='featured'/>
                </div>

                <Buttons />
            </div>
        </FormContainer>
      </div>
    </section>
  )
}

export default CreateProductPage