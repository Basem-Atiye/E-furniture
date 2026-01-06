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


function LinksDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size={'icon'} variant={'outline'} className='flex gap-4 max-w-[100px]'>
          <LuAlignLeft className='w-6 h-6'></LuAlignLeft>
        </Button>
      </DropdownMenuTrigger>


        <DropdownMenuContent className='w-40' align='start' sideOffset={10}>
          {
            dropDownMenuLinks.map((link)=>(
              
                  <Link href={link.href} key={link.href}>
                    <DropdownMenuItem >
                    {link.name}  
                    </DropdownMenuItem>               
                  </Link>
              
            ))
          }
        </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default LinksDropdown