'use client'

import React from 'react'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import { Button } from '../ui/button'
import { LuShare2 } from 'react-icons/lu'
import {FacebookMessengerIcon, FacebookMessengerShareButton, TwitterIcon, TwitterShareButton, WhatsappIcon, WhatsappShareButton} from 'react-share'

function ShareButton({id, name}:{id:string, name:string}) {

  const url = process.env.NEXT_PUBLIC_WEBSITE_URL;
  const shareLink = `${url}/products/${id}`

  return (
    <Popover>
        <PopoverTrigger asChild>
            <Button className='p-1 rounded-md ' variant={'outline'} size={'icon'}>
                <LuShare2 />
            </Button>
        </PopoverTrigger>
        <PopoverContent
            side='bottom'
            align='start'
            sideOffset={10}
            className='flex items-center gap-x-2 justify-center w-full'
        >
            <TwitterShareButton url={shareLink} title={name}>
                <TwitterIcon size={26} round/>
            </TwitterShareButton>
            <WhatsappShareButton url={shareLink} title={name}>
                <WhatsappIcon size={26} round/>
            </WhatsappShareButton>
        </PopoverContent>
    </Popover>
  )
}

export default ShareButton