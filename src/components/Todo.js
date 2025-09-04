import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';

function Todo() {
    const[todos, setTodos]=useState([]);

    const[newId, setNewId] = useState();
    const[newTitle, setNewTitle] = useState("");
    const[newCompleted, setNewCompleted] = useState("");

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then((response)=>response.json())
        .then((data)=> setTodos(data))
    },[]
    )

    function addTodo(){
        const id = newId.trim();
        const title = newTitle.trim();
        const completed = newCompleted.trim();

        if(id && title && completed){
            fetch('https://jsonplaceholder.typicode.com/todos',
                {
                    method:"POST",
                    body:JSON.stringify(
                        {
                            id,
                            title,
                            completed,
                        }
                    ),
                    headers:{"Content-Type":"application/json; charset=utf-8"}
                }
            )
            .then((response)=> response.json())
            .then((data) => {setTodos([...todos, data]);
                alert("User Added Successfuly!");
            })
            
        }
    }
  return (
   <table className='table'>
    <thead>
        <tr>
            <th>ID</th>
             <th>TITLE</th>
              <th>COMPLETED</th>
               
        </tr>
    </thead>
    <tbody>
        {todos.map((todo)=>
        <tr key={todo.id}>
            <td>{todo.id}</td>
            <td>{todo.title}</td>
            <td>{todo.completed}</td>
            <td>
                <Button variant='success'>Submit</Button>
                {/* //<Button variant='success'>Delete</Button> */}
            </td>
        </tr>)}
    </tbody>
    <tfoot>
        <tr>
            
            <td><input type='text' placeholder='enter Id' value={newId} onChange={(e)=> setNewId(e.target.value)}/></td>
            <td><input type='text' placeholder='enter title' value={newTitle} onChange={(e)=> setNewTitle(e.target.value)}/></td>
            <td><input type='text' placeholder='status' value={newCompleted} onChange={(e)=> setNewCompleted(e.target.value)}/></td>

             <td><Button variant='success' onClick={addTodo}>Add Todo</Button></td>
        </tr>
    </tfoot>
   </table>
  )
}

export default Todo;
