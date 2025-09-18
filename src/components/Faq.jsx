import React from 'react'
import { useState } from 'react'
import { questions } from '../data_faq'
import { Question } from './Question'

export const Faq = () => {
    const [faq]=useState(questions)
    const [openedIndex,setOpenedIndex] = useState(0)
    console.log(faq);
    
  return (
    <div className='space-y-4'>
        {faq.map(obj=><Question key={obj.id} {...obj} openedIndex={openedIndex} setOpenedIndex={setOpenedIndex}/>)}
    </div>
  )
}

