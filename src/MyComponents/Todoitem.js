import React from 'react'
import Todos from './Todos'

export const Todoitem = ({todo,ondelete}) => {
  return (
    <div>
     <h4>{todo.title}</h4>
     <p>{todo.desc}</p>
     <button className="btn btn-sm btn-danger" onclick={ondelete}>delete</button>
    </div>
  )
}

