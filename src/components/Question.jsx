import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { use } from 'react';
import { FaAngleDown } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa";

export const Question = ({id,title,info,openedIndex,setOpenedIndex}) => {
    const [isOpen,setIsOpen] = useState(false)
    const openTab=(obj)=>{
        setOpenedIndex(obj)
        setIsOpen(!isOpen)
    }

    useEffect(()=>{
        if(openedIndex!=id){
            setIsOpen(false)
        }
    })
  return (
    <div className='border border-blue-900 p-3 shadow-2xl rounded-2xl'>
        <div id={id} className='question qClosed flex justify-between items-center cursor-pointer transition'
                        onClick={()=>openTab(id)}>
            <span className='font-medium text-blue-950'>{title}</span>
            <span className='animate-bounce'>{!isOpen ? <FaAngleDown className='text-blue-950 hover:text-blue-400 hover:scale-200 transition'/> : <FaAngleUp className='text-blue-600 hover:text-blue-950 hover:scale-200 tansition'/>}</span>
        </div>
        {isOpen &&
        <div className='border-t border-blue-950 text-blue-600'>{info}</div>
        }
    </div>
  )
}
