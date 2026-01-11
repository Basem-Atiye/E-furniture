import React from 'react'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'


type TextAreaProps = {
    name: string,
    labelText?: string,
    defaultValue?: string
}


function TextAreaInput({name, labelText, defaultValue}:TextAreaProps) {
  return (
    <div className='mb-2'>
        <Label htmlFor='' className='mb-2 capitalize'>
        {name || labelText}
        </Label>

        <Textarea 
            id={name}
            name={name}
            defaultValue={defaultValue}
            required
            className='leading-loose'
        />
    </div>
  )
}

export default TextAreaInput