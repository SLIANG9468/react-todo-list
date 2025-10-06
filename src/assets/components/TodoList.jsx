import React, { useState } from 'react'

const TodoList = () => {
    const [newTodo, setNewTodo] = useState('');
    const [todos, setTodos] = useState([]);

    const handleSubmit = (e) =>{
        e.preventDefault();
        const todoObj = {
            title: newTodo,
            complete: false
        }
        setTodos([...todos,todoObj]);
        setNewTodo('');
    }

    const handleToggle = (idx) =>{
        const newTodos = todos;

        newTodos.map((todoObj, todoIdx) => {
            console.log(todoObj)
            if (todoIdx == idx) {
                todoObj.complete = !todoObj.complete;
            }
        })
        console.log(newTodos);
        setTodos([...newTodos]);
    }

    const handleRemove = (title) => {
        const newTodos = todos.filter(todoObj => todoObj.title != title)
        setTodos([...newTodos])
    }

  return (
    <>
    <form onSubmit={(e) => handleSubmit(e)}>
        <input type="text"
        placeholder = "Todo Item"
        onChange={(e) =>setNewTodo(e.target.value)}
        value={newTodo}/>
        <button type="submit">Submit</button>
    </form>
    <h3> My Todo List </h3>
    <ul>
        {todos.map((todoObj,idx)=>(
            <div key={idx} className = 'todo-item'>
            {todoObj.complete?
                <>
                <li style = {{backgroundColor:'green'}}> {todoObj.title} </li>
                <button onClick={()=>handleToggle(idx)}>Incomplete{idx + 1}</button>
                <button onClick={()=> handleRemove(todoObj.title)}>Remove</button>
                </>
            :
                <>
                <li style = {{backgroundColor:'red'}}>{todoObj.title}</li>
                <button onClick={()=> handleToggle(idx)}>complete{idx + 1}</button>
                <button onClick={()=> handleRemove(todoObj.title)}>Remove</button>
                </>
            }
            </div>
        ))}
    </ul>
    
    </>
  )
}

export default TodoList