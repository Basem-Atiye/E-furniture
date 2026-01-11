import React from 'react'
import FormInput from '@/components/form/FormInput'
import Buttons from '@/components/form/Buttons'
import FormContainer from '@/components/form/FormContainer'
import { createProductFunction, fetchSingleProduct, updateProductAction, updateProductImageAction } from '@/utils/actions'
import TextAreaInput from '@/components/form/TextAreaInput'
import PriceInput from '@/components/form/PriceInput'
import ImageInput from '@/components/form/ImageInput'
import CheckBoxInput from '@/components/form/CheckBoxInput'
import ImageInputContainer from '@/components/admin/products/ImageInputContainer'

async function EditProductPage({params}: {params:{id:string}}) {

  const {id} = await params;
  const product = await fetchSingleProduct(id);


  const {name, description, price, featured, image} = product

  return (
    <section>
      <h1 className='2xl font-semibold mb-8 capitalize'>Update Product</h1>

      <div className='border p-8 rounded-md'>

        <ImageInputContainer

          action={updateProductImageAction}
          name={name}
          image={image}
          text="Update Image">
          
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="url" value={image} />
        </ImageInputContainer>


        <FormContainer action={updateProductAction}>
            <div className='grid gap-4 md:grid-cols-2 my-4'>

                <input type="hidden" name="id" value={id} />
                

                <FormInput 
                  type='text'
                  name='name'
                  label='Product Name'
                  defaultValue={name}
                />

                <PriceInput defaultValue={price}/>

                <ImageInput name='image'/>

                <TextAreaInput 
                  name='description'
                  labelText='Product Name'
                  defaultValue={description}
                />

                <div className='mt-6'>
                    <CheckBoxInput name='featured' label='featured' defaultChecked={featured}/>
                </div>

                <Buttons text='Update Product'/>
            </div>
        </FormContainer>
      </div>
    </section>
  )
}

export default EditProductPage