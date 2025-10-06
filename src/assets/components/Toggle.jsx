import { useState } from 'react'

const Toggle = () => {

    const [newTodo, setNewTodo] = useState(false);
    const [todos, setTodos] = useState(0);

    const handleToggle = () => {
        if(newTodo) {
            setNewTodo(false);
            setTodos(todos - 1)
        } else {
            setNewTodo(true);
            setNewTodo(newTodo + 1);
        }
    }

    return (
        <>
        <h1>
            You have {todos} item to complete!
            {newTodo?
                <button onClick={handleToggle} > Incomplete</button>
            :
                <button onClick={handleToggle} > Complete </button>
            }
        </h1>
        </>
    )
}
export default Toggle