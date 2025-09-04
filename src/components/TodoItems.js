import React from 'react'
import './Todoitems.css';
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png'
import delete_icon from '../assets/delete.png'

const TodoItems = ({text, id, isCompleted, deleteTodo, toggle}) => {

  console.log(id)

  return (
    <div>
      <div onClick={()=>toggle(id)} className='container-tick'>
          <img src={ isCompleted ?  tick : not_tick} alt=''/>
          <p>{text}</p>
          <img onClick={()=>{deleteTodo(id)}} className='delete-icon' src={delete_icon} alt=''/>
      </div>
      
    </div>
  )
}

export default TodoItems
