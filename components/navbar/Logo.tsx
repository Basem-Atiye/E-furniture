import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'
import { VscCode } from 'react-icons/vsc'
import { links } from '@/utils/links'

function Logo() {
  return (
    <Button size={'icon'} variant={'outline'} asChild>
      <Link href={links.HOME.href}>
        <div>BA</div>
      </Link>
    </Button>
  )
}

export default Logo