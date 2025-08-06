import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {
  const [todo, setTodo] = useState(()=>{
   const saved = window.localStorage.getItem('taskList');
   return saved ? JSON.parse(saved) : [];
  })

  function addItem(newItem){
    setTodo([...todo, newItem])
    console.log(todo);
    
  }
  
  function deleteItem(item){
    setTodo(todo.filter(i=>i!==item))
  }

  function editTask(oldTask){
    let updatedTask = prompt('Edit task:', oldTask)
    if(updatedTask !== null){
        setTodo(todo.map(i=> i===oldTask? updatedTask : i))
    }
  }

  useEffect(()=>{
    window.localStorage.setItem('taskList', JSON.stringify(todo));
    
  }, [todo])

  return (
    <>
    <div className='size-150 mx-auto px-4 bg-pink-400 rounded-4xl'>
      <TodoInput onAdd={addItem}/>
      <div className=' mt-8 ml-8 w-128 size-100 rounded-2xl bg-pink-200'>
      <TodoList items={todo} onDelete={deleteItem} onEdit={editTask}/>
      </div>
    </div>

    </>
  )
}

export default App
