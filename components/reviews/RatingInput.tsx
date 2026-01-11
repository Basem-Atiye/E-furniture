import React from 'react'
import { Label } from '../ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"

function RatingInput({name, labelText}:{name:string, labelText?:string}) {

  const numbers =Array.from({length:5}, (_, index)=>{
    const value = index+1;
    return value.toString();
  }).reverse();


  return (
    <div className='mb-8 max-w-xs flex gap-5 items-center'>
        <Label className='capitalize'>
            {labelText || name}
        </Label>
        <Select defaultValue={numbers[0]} name={name} required>
            <SelectTrigger >
                <SelectValue  />
            </SelectTrigger>

            <SelectContent>
            {
                    numbers.map((number)=>{
                        return(
                            <SelectItem value={number} key={number}>{number}</SelectItem>
                        )
                    })
                }  
                
                
            </SelectContent>
        </Select>
    </div>
  )
}

export default RatingInput