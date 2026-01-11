import React from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'


type PriceFormatProps = {
    name?:string;
    defaultValue?:number;
}



function PriceInput({name, defaultValue}:PriceFormatProps) {
  return (
    <div className='mb-2'>
        <Label htmlFor='price' className='capitalize mb-4'>
            Price ($)
        </Label>

        <Input 
            id={name || "price"}
            type='number'
            name={name || "price"}
            min={0}
            defaultValue={defaultValue || 100}
            required
        />
    </div>
  )
}

export default PriceInput