'use client'

import React from 'react'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'
import { useFormStatus } from 'react-dom';
import { VscLoading } from "react-icons/vsc";

type btnSize = "lg" | "default" | "sm" | "icon";

type SubmitProps = {
  className?: string,
  text?: string,
  size?: btnSize
}



function Buttons({className='', text="Create Product", size='lg'}: SubmitProps) {

  const {pending} = useFormStatus();



  return (
    <Button
      type='submit'
      disabled={pending}
      className={cn('capitalize', className)}
      size={size}
    >
    {
      pending ? (
        <>
          Please Wait <VscLoading className='mr-2 h-4 w-4 animate-spin'/>
        </>
      ) :
      (
        text
      )
    }
    </Button>
  )
}

export default Buttons