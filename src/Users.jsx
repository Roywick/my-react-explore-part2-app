import { useState } from "react"
import { useEffect } from "react"
import Todo from "./Todo";

export default function Users() {

    const [todos,setTodos] = useState([]);

    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(res => res.json())
            .then(data => setTodos(data))

    }, [])

    return (
        <div>
            <h3>Todos: {todos.length}</h3>
            {
                todos.map(todos => <Todo todos={todos}></Todo>)
            }
        </div>
    )
}

/**
 * 1.declare a state to hold the data
 * 2.useEffect with call back data and dependency array.
 * 3.use fetch to load data
 */