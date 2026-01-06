'use client'

import React, { useState } from 'react'
import { Input } from '../ui/input'
import { useRouter, useSearchParams } from 'next/navigation'
import {useDebouncedCallback} from 'use-debounce'
import { Replace } from 'lucide-react'
import { links } from '@/utils/links'


function NavSearch() {

  const searchParams = useSearchParams();
  const [search, setSearch] = useState(
    searchParams.get('search')?.toString() || ''
  );

  const {replace} = useRouter();

  const handleSearch = useDebouncedCallback((value:string)=> {
      const params= new URLSearchParams(searchParams)

      if(value){
        params.set('search', value);
      }
      else{
        params.delete('search');
      }

      replace(`${links.PRODUCTS.href}?${params.toString()}`)
      
  }, 500)


  return (
    <Input 
      type='serach'
      placeholder='Search...'
      className='max-w-xs dark:bg-muted'
      value={search}
      onChange={(e)=>{
        setSearch(e.target.value);
        handleSearch(e.target.value);
      }}
    />
  )
}

export default NavSearch