'use client'

import { SignOutButton } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'
import { toast } from 'sonner'

function SignOutLink() {

  function handleLogOut(){
    toast("Sign out ...")
  }

  return (
    
    <SignOutButton>
      <Link href={'/'} className='w-full text-left bg-red-500 flex justify-center py-2 rounded-lg' onClick={handleLogOut}>
        Sign Out
      </Link>
    </SignOutButton>
    
  )
}

export default SignOutLink