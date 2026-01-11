
import React from 'react'

import CardSignButton from '../form/CardSignButton';

import FavoriteToggleForm from './FavoriteToggleForm';
import { auth } from '@clerk/nextjs/server';
import { fetchFavID } from '@/utils/actions'



async function FavoriteToggleButton({productId}: {productId:string}) {

  const {userId} = await auth();

  if(!userId) return <CardSignButton />
  const fetchID = await fetchFavID({productID:productId})

  

  return (
        <FavoriteToggleForm productID={productId} favoriteID={fetchID}/>
  )
}

export default FavoriteToggleButton