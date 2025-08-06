import React, { useState } from 'react'

const TodoInput = ({onAdd}) => {
    const [text, setText] = useState('')
    
    function handleSubmit(e){
        e.preventDefault()
        if(text.trim()){
            onAdd(text)
            setText('')
        }
    }

  return (
    <form onSubmit={handleSubmit}>
    <div className='flex items-center pt-10 pl-8'>
      <input type="text" value= {text} placeholder='Write your task here...' className='w-md px-2 py-2 rounded-xl bg-pink-200 text-black' onChange={(e)=>setText(e.target.value)}/>
      <button type='submit' className='mx-1.5 h-10 w-15 px-2 py-2 rounded-xl bg-gray-600 hover:bg-gray-800 cursor-pointer' >Add</button>
    </div>
    </form>
  )
}

export default TodoInput
