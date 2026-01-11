'use client'

import { useUser } from '@clerk/nextjs'
import React from 'react'
import { LuUser } from 'react-icons/lu';

function UserIcon() {

  const { user, isLoaded } = useUser();
  const profile_img = user?.imageUrl;

  if (!isLoaded) {
    return (
      <LuUser className='w-6 h-6 rounded-full bg-blue-700 text-white'/>
    )
  }
  
  if (!user) {
    return (
        <LuUser className='w-6 h-6 rounded-full bg-blue-700 text-white'/>
      
    )
  }

  return (
    <div>
        <img 
          src={profile_img} 
          alt={user.firstName || 'User'} 
          className='w-6 h-6 rounded-full object-cover' 
        />
    </div>
  )
}

export default UserIcon