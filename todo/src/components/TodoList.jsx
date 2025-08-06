import React from 'react'
import {Trash2, Pencil} from 'lucide-react'

const TodoList = ({items, onDelete, onEdit}) => {
  
  return (
    <div className='text-black font-medium p-5'>
    <ul className='list-disc list-inside text-left space-y-4'>
        {items.map((item, index)=>(
            
            <li className='h-16 w-full bg-pink-200 border-none rounded-xl shadow-md flex items-center justify-between px-4' key={index}>{item}
                 <div className='flex items-end gap-1'>
                 <button className='border-transparent flex p-1 rounded-sm' onClick={()=>onEdit(item)}><Pencil/></button>
                <button className='border-transparent flex p-1 rounded-sm' onClick={()=>onDelete(item)}><Trash2/></button>
                </div>
                 </li>
            
        ))}
    </ul>
    </div>
  )
}

export default TodoList
