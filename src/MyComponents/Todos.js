import React from 'react'
import {Todoitem} from "./Todoitem";
export const Todos = (props) => {
  return (
    <div classname="container">
      <h3 class="text-center my-3">Todos list</h3>
      {props.todos.map((todo)=>{
    return<Todoitem todo={todo} key={todo.sno} ondelete ={props.ondelete}/>
      })}
    </div>
   )
}

  
