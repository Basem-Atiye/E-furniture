import { SignInButton } from '@clerk/nextjs'
import React from 'react'
import { Button } from '../ui/button'
import { FaRegHeart } from 'react-icons/fa'

function CardSignButton() {
  return (
    <SignInButton mode='modal'>
        <Button 
            type='button'
            size={'icon'}
            variant = {'ghost'}
            className='p-3 cursor-pointer bg-gray-700 hover:bg-gray-900 rounded-xl shadow-md transition duration-200'
            asChild
        >
            <FaRegHeart />
        </Button>
    </SignInButton>
  )
}

export default CardSignButton