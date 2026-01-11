'use client'

import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { LuAlignLeft } from 'react-icons/lu'
import Link from 'next/link'
import { Button } from '../ui/button'
import { dropDownMenuLinks } from '@/utils/links'
import UserIcon from './UserIcon'
import SignOutLink from './SignOutLink'
import { SignedIn, SignedOut, SignInButton, SignUpButton } from '@clerk/nextjs'
import { checkIsAdmin } from '@/utils/actions'

function LinksDropdown() {
  const [mounted, setMounted] = React.useState(false);
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    checkIsAdmin().then(setIsAdmin);
  }, []);

  if (!mounted) {
    return (
      <Button variant={'outline'} className='flex gap-4 max-w-[100px]'>
        <LuAlignLeft className='w-6 h-6'></LuAlignLeft>
        <UserIcon />
      </Button>
    );
  }

  return (
    
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={'outline'} className='flex gap-4 max-w-[100px]'>
          <LuAlignLeft className='w-6 h-6'></LuAlignLeft>
          <UserIcon />
        </Button>
      </DropdownMenuTrigger>



        <DropdownMenuContent className='w-40' align='start' sideOffset={10}>

          <SignedOut>
          <DropdownMenuItem >
              <SignInButton mode='modal'>
                <Button className='w-full'>
                  Sign In
                </Button>
              </SignInButton>
          </DropdownMenuItem>
          <DropdownMenuItem >
              <SignUpButton mode='modal'>
                <Button className='w-full' variant={'outline'}>
                  SignUp
                </Button>
              </SignUpButton>
          </DropdownMenuItem>
          </SignedOut>
          
          <SignedIn>
            
          {
            dropDownMenuLinks.map((link)=>{
              
              if (link.name === 'Dashboard' && !isAdmin) return null;

              return (
                  <Link href={link.href} key={link.href}>
                      <DropdownMenuItem >
                      {link.name}  
                      </DropdownMenuItem>
                  </Link>)
            })
          }
          <DropdownMenuItem >
              <SignOutLink />
          </DropdownMenuItem>

          </SignedIn>

        </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default LinksDropdown