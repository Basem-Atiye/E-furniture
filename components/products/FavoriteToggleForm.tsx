

import React from 'react'
import FormContainer from '../form/FormContainer'
import CardSubmitButton from '../form/CardSubmitButton'
import { toggleFavAction } from '@/utils/actions'


type toggleFavActionProps = {
  productID:string,
  favoriteID:string | null,

}


function FavoriteToggleForm({productID, favoriteID}:toggleFavActionProps) {


  const toggleAction = toggleFavAction.bind(null, {productID,favoriteID})



  return (
    <FormContainer action={toggleAction}>
      <CardSubmitButton isFav={favoriteID ? true : false}/>
    </FormContainer>
  )
}

export default FavoriteToggleForm